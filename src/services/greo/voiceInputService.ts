/**
 * English-only waveform voice dictation service for Greo.
 * Captures echo-cancelled mic audio, animates the real-time waveform bar,
 * runs Whisper small.en (desktop) or base.en/tiny.en (mobile) locally in a Worker
 * ONLY when microphone input is activated, and normalizes proper nouns cleanly.
 */

export type MicStatus = "idle" | "listening" | "transcribing" | "error";

export interface MicSnapshot {
  supported: boolean;
  status: MicStatus;
  progress: number | null;
  error: string | null;
}

type MicListener = (snapshot: MicSnapshot) => void;
type LevelListener = (levels: number[]) => void;

const WAVEFORM_BAR_COUNT = 38;

export function selectPreferredWhisperModel():
  | "onnx-community/whisper-small.en"
  | "onnx-community/whisper-base.en"
  | "onnx-community/whisper-tiny.en" {
  if (typeof navigator === "undefined") return "onnx-community/whisper-tiny.en";
  const nav = navigator as Navigator & { deviceMemory?: number };
  const mem = nav.deviceMemory;
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  // Desktop browsers run Whisper small.en for maximum English recognition accuracy
  if (!isMobile && (mem === undefined || mem >= 4)) {
    return "onnx-community/whisper-small.en";
  }
  // Modern phones run Whisper base.en; sub-4GB mobile falls back safely to tiny.en
  if (mem === undefined || mem >= 4) {
    return "onnx-community/whisper-base.en";
  }
  return "onnx-community/whisper-tiny.en";
}

/** Downsample AudioContext PCM to 16 kHz mono */
function downsampleTo16kHz(buffer: Float32Array, sourceRate: number): Float32Array {
  if (sourceRate === 16000) return buffer;
  const ratio = sourceRate / 16000;
  const newLength = Math.max(1, Math.round(buffer.length / ratio));
  const result = new Float32Array(newLength);
  for (let i = 0; i < newLength; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(buffer.length, Math.floor((i + 1) * ratio));
    let sum = 0;
    let count = 0;
    for (let j = start; j < end; j++) {
      sum += buffer[j];
      count++;
    }
    result[i] = count > 0 ? sum / count : 0;
  }
  return result;
}

/** Remove DC offset, trim quiet dead air with 260ms syllable margin, and normalize level */
function prepareSpeechPcm(pcm16k: Float32Array): Float32Array | null {
  if (pcm16k.length < 4000) return null; // < 0.25s

  let mean = 0;
  for (let i = 0; i < pcm16k.length; i++) mean += pcm16k[i];
  mean /= pcm16k.length;

  const centered = new Float32Array(pcm16k.length);
  let sumSq = 0;
  let peak = 0;
  for (let i = 0; i < pcm16k.length; i++) {
    const val = pcm16k[i] - mean;
    centered[i] = val;
    const a = Math.abs(val);
    if (a > peak) peak = a;
    sumSq += a * a;
  }
  const rms = Math.sqrt(sumSq / centered.length);
  if (rms < 0.0035 || peak < 0.014) return null;

  const gate = Math.max(0.007, peak * 0.045);
  let start = 0;
  while (start < centered.length && Math.abs(centered[start]) < gate) start++;
  let end = centered.length - 1;
  while (end > start && Math.abs(centered[end]) < gate) end--;

  const padSamples = 4160; // 260ms breath margin keeps the opening syllable from getting clipped
  const sliceStart = Math.max(0, start - padSamples);
  const sliceEnd = Math.min(centered.length, end + 1 + padSamples);
  if (sliceEnd - sliceStart < 3200) return null;

  const trimmed = centered.slice(sliceStart, sliceEnd);
  let slicePeak = 0;
  for (let i = 0; i < trimmed.length; i++) {
    const a = Math.abs(trimmed[i]);
    if (a > slicePeak) slicePeak = a;
  }

  // Gently boost quiet laptop/mobile microphones to healthy 0.72 peak
  if (slicePeak > 0.02 && slicePeak < 0.5) {
    const gain = Math.min(6, 0.72 / slicePeak);
    for (let i = 0; i < trimmed.length; i++) {
      trimmed[i] = Math.max(-0.98, Math.min(0.98, trimmed[i] * gain));
    }
  }

  return trimmed;
}

/** Clean Whisper artifacts and normalize portfolio/tech proper nouns + Indian accent variants */
export function cleanDictationTranscript(raw: string): string {
  return raw
    .replace(/\[[^\]]*\]|\((?:music|applause|laughter|silence|blank audio)\)/gi, " ")
    .replace(/\b(?:thanks for watching|thank you for watching|please subscribe)\b[.!]*/gi, " ")
    .replace(
      /\b(?:ashish|asish|asis|aashish|aashis|ashis)\s+(?:dabi|dabbi|dhabi|dhavi|davi|davie|dobhi|dabhi|dhaby)\b/gi,
      "Ashish Dabhi",
    )
    .replace(/\b(?:asish|asis|aashish|aashis|ashis)(?='s\b|\b)/gi, "Ashish")
    .replace(/\b(?:grio|grea|greao|greyo)\b/gi, "Greo")
    .replace(/\b(?:lamina|looma|loumina)\s*ai\b/gi, "Lumina AI")
    .replace(/\b(?:code\s*lens)\b/gi, "CodeLens")
    .replace(/\b(?:test\s*yo|testiyo)\b/gi, "Testio")
    .replace(/\b(?:mail\s*guard)\b/gi, "MailGuard")
    .replace(/\b(?:dry\s*tis|drightis|dritis)\b/gi, "Drytis")
    .replace(/\b(?:stakizer|stackizer|stack\s*yzer)\b/gi, "Stackyzer")
    .replace(/\b(?:first\s*step\s*ai)\b/gi, "FirststepAI")
    .replace(/\b(?:fast\s*api)\b/gi, "FastAPI")
    .replace(/\s+/g, " ")
    .trim();
}

class GreoVoiceInputService {
  private listeners = new Set<MicListener>();
  private levelListeners = new Set<LevelListener>();
  private worker: Worker | null = null;
  private mediaStream: MediaStream | null = null;
  private audioCtx: AudioContext | null = null;
  private analyserNode: AnalyserNode | null = null;
  private processorNode: ScriptProcessorNode | null = null;
  private meterTimer: number | null = null;
  private waveformBars: number[] = Array(WAVEFORM_BAR_COUNT).fill(0.06);
  private recordedChunks: Float32Array[] = [];
  private recordedSampleRate = 16000;
  private activeSessionId = 0;
  private onCompleteCb: ((text: string, autoSend: boolean) => void) | null = null;
  private pendingAutoSend = false;

  private state: MicSnapshot = {
    supported:
      typeof navigator !== "undefined" &&
      Boolean(navigator.mediaDevices?.getUserMedia) &&
      typeof Worker !== "undefined",
    status: "idle",
    progress: null,
    error: null,
  };

  private emit(): void {
    const snap = this.getSnapshot();
    for (const cb of this.listeners) cb(snap);
  }

  private emitLevels(): void {
    const snapshot = [...this.waveformBars];
    for (const cb of this.levelListeners) cb(snapshot);
  }

  getSnapshot(): MicSnapshot {
    return { ...this.state };
  }

  subscribe(listener: MicListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  subscribeLevels(listener: LevelListener): () => void {
    this.levelListeners.add(listener);
    listener([...this.waveformBars]);
    return () => {
      this.levelListeners.delete(listener);
    };
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    const worker = new Worker(new URL("./sttWorker.ts", import.meta.url), {
      type: "module",
    });

    worker.onmessage = (
      event: MessageEvent<{
        type: string;
        requestId: number;
        text?: string;
        progress?: number;
        message?: string;
      }>,
    ) => {
      const msg = event.data;
      if (msg.requestId !== this.activeSessionId) return;

      if (msg.type === "progress") {
        if (this.state.status === "transcribing") {
          this.state = { ...this.state, progress: msg.progress ?? null };
          this.emit();
        }
        return;
      }

      if (msg.type === "result") {
        const cleaned = cleanDictationTranscript(msg.text || "");
        const autoSend = this.pendingAutoSend;
        this.pendingAutoSend = false;
        this.state = { ...this.state, status: "idle", progress: null, error: null };
        this.emit();
        if (cleaned) {
          this.onCompleteCb?.(cleaned, autoSend);
        }
        return;
      }

      if (msg.type === "error") {
        this.pendingAutoSend = false;
        this.state = {
          ...this.state,
          status: "error",
          progress: null,
          error: "Transcription failed.",
        };
        this.emit();
      }
    };

    worker.onerror = () => {
      this.pendingAutoSend = false;
      this.state = {
        ...this.state,
        status: "error",
        progress: null,
        error: "Voice worker error.",
      };
      this.emit();
    };

    this.worker = worker;
    return worker;
  }

  async start(onComplete: (text: string, autoSend: boolean) => void): Promise<void> {
    if (!this.state.supported) {
      this.state = { ...this.state, status: "error", error: "Microphone unavailable." };
      this.emit();
      return;
    }

    this.cancel();
    this.onCompleteCb = onComplete;
    this.activeSessionId += 1;
    const sessionId = this.activeSessionId;

    // Pre-warm Whisper immediately while the user is still speaking into the waveform bar
    const modelId = selectPreferredWhisperModel();
    this.ensureWorker().postMessage({ type: "warm", modelId });

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      if (sessionId !== this.activeSessionId) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) throw new Error("AudioContext unsupported");

      const ctx = new AudioCtor();
      if (ctx.state !== "running") {
        await ctx.resume();
      }

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.65;

      const processor = ctx.createScriptProcessor(4096, 1, 1);
      const silentSink = ctx.createGain();
      silentSink.gain.value = 0;

      this.recordedChunks = [];
      this.recordedSampleRate = ctx.sampleRate;
      this.mediaStream = stream;
      this.audioCtx = ctx;
      this.analyserNode = analyser;
      this.processorNode = processor;
      this.waveformBars = Array(WAVEFORM_BAR_COUNT).fill(0.06);

      processor.onaudioprocess = (ev) => {
        if (sessionId !== this.activeSessionId) return;
        const ch = ev.inputBuffer.getChannelData(0);
        this.recordedChunks.push(new Float32Array(ch));
      };

      source.connect(analyser);
      analyser.connect(processor);
      processor.connect(silentSink);
      silentSink.connect(ctx.destination);

      const timeData = new Uint8Array(analyser.fftSize);
      this.meterTimer = window.setInterval(() => {
        if (!this.analyserNode || sessionId !== this.activeSessionId) return;
        this.analyserNode.getByteTimeDomainData(timeData);
        let peak = 0;
        let sum = 0;
        for (let i = 0; i < timeData.length; i++) {
          const sample = Math.abs((timeData[i] - 128) / 128);
          if (sample > peak) peak = sample;
          sum += sample * sample;
        }
        const rms = Math.sqrt(sum / timeData.length);
        // Logarithmic boost so normal conversational voices animate clearly while quiet pauses stay dots
        const rawLevel = Math.max(rms * 3.8, peak * 1.45);
        const gated = rawLevel < 0.045 ? 0.06 : Math.min(1, 0.1 + Math.pow(rawLevel, 0.72));
        this.waveformBars = [...this.waveformBars.slice(1), gated];
        this.emitLevels();
      }, 45);

      this.state = { ...this.state, status: "listening", progress: null, error: null };
      this.emit();
      this.emitLevels();
    } catch {
      this.cleanupCapture();
      this.state = {
        ...this.state,
        status: "error",
        progress: null,
        error: "Microphone permission denied.",
      };
      this.emit();
    }
  }

  finish(autoSend = false): void {
    if (this.state.status !== "listening") return;
    const chunks = this.recordedChunks;
    const sr = this.recordedSampleRate;
    this.recordedChunks = [];
    this.cleanupCapture();

    const totalLen = chunks.reduce((acc, c) => acc + c.length, 0);
    const merged = new Float32Array(totalLen);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.length;
    }

    const pcm16k = downsampleTo16kHz(merged, sr);
    const cleanPcm = prepareSpeechPcm(pcm16k);
    if (!cleanPcm) {
      this.pendingAutoSend = false;
      this.state = { ...this.state, status: "idle", progress: null, error: null };
      this.emit();
      return;
    }

    this.pendingAutoSend = autoSend;
    this.state = { ...this.state, status: "transcribing", progress: null, error: null };
    this.emit();

    const worker = this.ensureWorker();
    worker.postMessage(
      {
        type: "transcribe",
        requestId: this.activeSessionId,
        modelId: selectPreferredWhisperModel(),
        audio: cleanPcm,
      },
      [cleanPcm.buffer],
    );
  }

  cancel(): void {
    this.activeSessionId += 1;
    this.pendingAutoSend = false;
    this.recordedChunks = [];
    this.cleanupCapture();
    if (
      this.state.status !== "idle" ||
      this.state.error !== null ||
      this.state.progress !== null
    ) {
      this.state = { ...this.state, status: "idle", progress: null, error: null };
      this.emit();
    }
  }

  private cleanupCapture(): void {
    if (this.meterTimer !== null) {
      clearInterval(this.meterTimer);
      this.meterTimer = null;
    }
    this.analyserNode = null;
    if (this.processorNode) {
      this.processorNode.onaudioprocess = null;
      try {
        this.processorNode.disconnect();
      } catch {
        // Ignore
      }
      this.processorNode = null;
    }
    if (this.audioCtx) {
      try {
        void this.audioCtx.close();
      } catch {
        // Ignore
      }
      this.audioCtx = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((t) => t.stop());
      this.mediaStream = null;
    }
    this.waveformBars = Array(WAVEFORM_BAR_COUNT).fill(0.06);
  }
}

export const greoVoiceInput = new GreoVoiceInputService();
