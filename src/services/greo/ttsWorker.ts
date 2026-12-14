/// <reference lib="webworker" />
import { KokoroTTS, env as kokoroEnv } from "kokoro-js";

const baseUrl = new URL(import.meta.env.BASE_URL || "/", self.location.origin).href;

// Ensure ONNX Runtime loads real .mjs / .wasm binaries in both Vite Dev (localhost:5173)
// and static production (ashishdabhi.in / vite preview) without hitting SPA HTML fallbacks.
kokoroEnv.wasmPaths = import.meta.env.DEV
  ? new URL("ort-kokoro/", baseUrl).href
  : "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/";

type KokoroVoiceId = "af_heart" | "af_nicole" | "am_michael" | "am_adam";

interface SpeakRequest {
  type: "speak";
  requestId: number;
  text: string;
  voice?: KokoroVoiceId;
}

interface SpeakChunkRequest {
  type: "speak-chunk";
  requestId: number;
  text: string;
  voice?: KokoroVoiceId;
}

interface FinishStreamRequest {
  type: "finish-stream";
  requestId: number;
}

interface CancelRequest {
  type: "cancel";
  requestId: number;
}

type WorkerRequest =
  | SpeakRequest
  | SpeakChunkRequest
  | FinishStreamRequest
  | CancelRequest;

const KOKORO_MODEL_ID = "onnx-community/Kokoro-82M-v1.0-ONNX";
const DEFAULT_KOKORO_VOICE: KokoroVoiceId = "af_heart";
const KOKORO_SPEED = 1.07;

let kokoroPromise: Promise<KokoroTTS> | null = null;
let loadedDevice: "webgpu" | "wasm" | null = null;
let webgpuFailed = false;
let activeRequestId = 0;
let currentSynthesizingId = 0;
let workerQueue: Promise<void> = Promise.resolve();

/**
 * Split normalized English prose into crisp low-latency chunks:
 * - Chunk 1 targets ~24-76 chars for ultra-fast time-to-first-audio.
 * - Chunk 2 targets <=115 chars and subsequent chunks <=148 chars so inference stays
 *   comfortably ahead of playback without multi-second dead pauses.
 */
function splitSpeechChunks(text: string): string[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];

  const rawSentences = normalized
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => /[A-Za-z0-9]/.test(s));

  const balanced: string[] = [];
  for (let idx = 0; idx < rawSentences.length; idx++) {
    const sentence = rawSentences[idx];
    const isOpening = idx === 0 && balanced.length === 0;
    const limit = isOpening ? 76 : idx === 1 ? 115 : 148;
    if (sentence.length <= limit) {
      balanced.push(sentence);
      continue;
    }

    // Split long sentences safely at comma/semicolon clause breaks
    const clauses = sentence.split(/(?<=[,;])\s+/);
    let current = "";
    for (const clause of clauses) {
      if (!clause) continue;
      const openingSlice = balanced.length === 0;
      const chunkLimit = openingSlice ? 76 : balanced.length === 1 ? 115 : 148;
      const minPiece = openingSlice ? 24 : 52;
      if (current && current.length + clause.length + 1 > chunkLimit && current.length >= minPiece) {
        balanced.push(current.trim());
        current = clause;
      } else {
        current = current ? `${current} ${clause}` : clause;
      }
    }
    if (current.trim()) {
      balanced.push(current.trim());
    }
  }

  // Only merge ultra-short fragments so Chunk 0 stays fast while prose stays connected
  const merged: string[] = [];
  for (let i = 0; i < balanced.length; i++) {
    const part = balanced[i];
    const prev = merged[merged.length - 1];
    const isTinyOpeningMerge =
      merged.length === 1 && prev.length < 24 && prev.length + part.length + 1 <= 76;
    const isBodyMerge =
      merged.length > 1 && prev && prev.length < 72 && prev.length + part.length + 1 <= 148;
    if (isTinyOpeningMerge || isBodyMerge) {
      merged[merged.length - 1] = `${prev} ${part}`;
    } else {
      merged.push(part);
    }
  }

  return merged.length > 0 ? merged : [normalized];
}

/**
 * Compress unnaturally long (>125ms) silent gaps inside Kokoro output (typical around ',', '.', newlines)
 * down to a crisp 72ms natural human breath while preserving every spoken consonant.
 */
function compressLongInternalPauses(samples: Float32Array, sampleRate: number): Float32Array {
  const frameSize = Math.max(1, Math.round(sampleRate * 0.004)); // 4ms frames
  const maxSilentFrames = Math.round(0.136 / 0.004); // 136ms gate
  const keepLeadFrames = Math.round(0.034 / 0.004); // 34ms post-speech falloff
  const keepTailFrames = Math.round(0.034 / 0.004); // 34ms pre-speech lead-in
  const silentPeakGate = 0.008;

  const totalFrames = Math.floor(samples.length / frameSize);
  if (totalFrames <= maxSilentFrames + 4) return samples;

  const isSilentFrame = new Uint8Array(totalFrames);
  for (let f = 0; f < totalFrames; f++) {
    const base = f * frameSize;
    let peak = 0;
    for (let j = 0; j < frameSize; j++) {
      const a = Math.abs(samples[base + j]);
      if (a > peak) peak = a;
    }
    isSilentFrame[f] = peak < silentPeakGate ? 1 : 0;
  }

  const keepSegments: Array<{ start: number; end: number }> = [];
  let segStart = 0;
  let f = 0;
  while (f < totalFrames) {
    if (!isSilentFrame[f]) {
      f++;
      continue;
    }
    const silentStart = f;
    while (f < totalFrames && isSilentFrame[f]) f++;
    const silentLen = f - silentStart;
    if (silentLen > maxSilentFrames) {
      const cutStart = (silentStart + keepLeadFrames) * frameSize;
      const cutEnd = (f - keepTailFrames) * frameSize;
      if (cutEnd > cutStart) {
        if (cutStart > segStart) keepSegments.push({ start: segStart, end: cutStart });
        segStart = cutEnd;
      }
    }
  }
  if (segStart < samples.length) keepSegments.push({ start: segStart, end: samples.length });
  if (keepSegments.length <= 1) return samples;

  let outLen = 0;
  for (const seg of keepSegments) outLen += seg.end - seg.start;
  const result = new Float32Array(outLen);
  const fadeSamples = Math.min(Math.round(sampleRate * 0.008), 192);

  let writePos = 0;
  for (let s = 0; s < keepSegments.length; s++) {
    const seg = keepSegments[s];
    const chunk = samples.subarray(seg.start, seg.end);
    result.set(chunk, writePos);
    if (s > 0) {
      const len = Math.min(fadeSamples, chunk.length);
      for (let k = 0; k < len; k++) {
        result[writePos + k] *= k / len;
      }
    }
    if (s < keepSegments.length - 1) {
      const len = Math.min(fadeSamples, chunk.length);
      const tailOffset = writePos + chunk.length - len;
      for (let k = 0; k < len; k++) {
        result[tailOffset + k] *= 1 - k / len;
      }
    }
    writePos += chunk.length;
  }
  return result;
}

/** Trim boundary gaps, compress internal pauses, soft-limit peaks, and taper edges */
function processAudioChunk(raw: Float32Array, sampleRate: number): Float32Array {
  if (raw.length === 0) return raw;

  const silenceThreshold = 0.01;
  let start = 0;
  while (start < raw.length && Math.abs(raw[start]) < silenceThreshold) start++;
  let end = raw.length - 1;
  while (end > start && Math.abs(raw[end]) < silenceThreshold) end--;

  const leadPad = Math.round(sampleRate * 0.003);
  const tailPad = Math.round(sampleRate * 0.006);
  const sliceStart = Math.max(0, start - leadPad);
  const sliceEnd = Math.min(raw.length, end + 1 + tailPad);

  if (sliceEnd <= sliceStart) return new Float32Array(0);

  const clipped = new Float32Array(sliceEnd - sliceStart);
  for (let i = 0; i < clipped.length; i++) {
    const v = raw[sliceStart + i];
    clipped[i] = Number.isFinite(v)
      ? v > 0.98
        ? 0.98
        : v < -0.98
          ? -0.98
          : v
      : 0;
  }

  const out = compressLongInternalPauses(clipped, sampleRate);

  // 10ms cosine edge taper pairs with AudioContext 10ms overlap for gapless transition
  const fadeLen = Math.min(Math.round(sampleRate * 0.01), Math.floor(out.length / 4));
  for (let i = 0; i < fadeLen; i++) {
    const gain = 0.5 * (1 - Math.cos((Math.PI * i) / fadeLen));
    out[i] *= gain;
    out[out.length - 1 - i] *= gain;
  }

  return out;
}

function makeProgressReporter(requestId: number) {
  const fileProgress = new Map<string, { loaded: number; total: number }>();
  let maxFraction = 0;
  let lastReportedPct = -1;

  return (info: {
    status?: string;
    file?: string;
    loaded?: number;
    total?: number;
  }) => {
    if (requestId !== activeRequestId) return;

    if (info.status === "progress" && info.file) {
      fileProgress.set(info.file, {
        loaded: info.loaded ?? 0,
        total: info.total ?? 0,
      });

      let loadedSum = 0;
      let totalSum = 0;
      for (const entry of fileProgress.values()) {
        if (entry.total >= 250_000) {
          loadedSum += entry.loaded;
          totalSum += entry.total;
        }
      }
      if (totalSum === 0) return;

      const fraction = Math.min(0.99, Math.max(maxFraction, loadedSum / totalSum));
      maxFraction = fraction;

      const pct = Math.round(fraction * 100);
      if (pct !== lastReportedPct) {
        lastReportedPct = pct;
        self.postMessage({
          type: "progress",
          requestId,
          progress: fraction,
        });
      }
    } else if (info.status === "ready") {
      maxFraction = 1;
      self.postMessage({
        type: "progress",
        requestId,
        progress: 1,
      });
    }
  };
}

async function canUseWebGPUForKokoro(): Promise<boolean> {
  if (webgpuFailed) return false;
  const nav = self.navigator as unknown as {
    userAgent?: string;
    deviceMemory?: number;
    gpu?: {
      requestAdapter?: (opts?: { powerPreference?: string }) => Promise<unknown | null>;
    };
  };
  const ua = nav?.userAgent || "";
  const isMobile = /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
  if (isMobile) return false;
  if (typeof nav?.deviceMemory === "number" && nav.deviceMemory < 6) return false;
  if (!nav?.gpu?.requestAdapter) return false;

  try {
    const adapter = await Promise.race([
      nav.gpu.requestAdapter({ powerPreference: "high-performance" }),
      new Promise<null>((resolve) => self.setTimeout(() => resolve(null), 1800)),
    ]);
    return Boolean(adapter);
  } catch {
    return false;
  }
}

async function getKokoroModel(requestId: number): Promise<KokoroTTS> {
  if (!kokoroPromise) {
    const reporter = makeProgressReporter(requestId);
    kokoroPromise = (async () => {
      const preferWebGPU = await canUseWebGPUForKokoro();
      if (preferWebGPU) {
        try {
          loadedDevice = "webgpu";
          return await KokoroTTS.from_pretrained(KOKORO_MODEL_ID, {
            dtype: "fp32",
            device: "webgpu",
            progress_callback: reporter,
          });
        } catch {
          // Graceful fallback to CPU WASM q8 if WebGPU initialization fails or OOMs
          webgpuFailed = true;
          loadedDevice = null;
        }
      }
      loadedDevice = "wasm";
      return KokoroTTS.from_pretrained(KOKORO_MODEL_ID, {
        dtype: "q8",
        device: "wasm",
        progress_callback: reporter,
      });
    })().catch((err) => {
      kokoroPromise = null;
      loadedDevice = null;
      throw err;
    });
  }
  return kokoroPromise;
}

async function generateWithFallback(
  requestId: number,
  chunkText: string,
  voice: KokoroVoiceId,
) {
  const tts = await getKokoroModel(requestId);
  if (activeRequestId !== requestId) return null;

  try {
    return await tts.generate(chunkText, {
      voice,
      speed: KOKORO_SPEED,
    });
  } catch (err) {
    if (loadedDevice === "webgpu" && !webgpuFailed && activeRequestId === requestId) {
      // Automatic recovery to WASM q8 if GPU device resets or collides under memory pressure
      webgpuFailed = true;
      kokoroPromise = null;
      loadedDevice = null;
      const fallbackTts = await getKokoroModel(requestId);
      if (activeRequestId !== requestId) return null;
      return fallbackTts.generate(chunkText, {
        voice,
        speed: KOKORO_SPEED,
      });
    }
    throw err;
  }
}

async function synthesizeAndPost(
  requestId: number,
  chunkText: string,
  voice: KokoroVoiceId,
): Promise<void> {
  if (activeRequestId !== requestId) return;

  currentSynthesizingId = requestId;
  self.postMessage({ type: "synth-start", requestId });
  let raw: Awaited<ReturnType<KokoroTTS["generate"]>> | null = null;
  try {
    raw = await generateWithFallback(requestId, chunkText, voice);
  } finally {
    if (currentSynthesizingId === requestId) {
      currentSynthesizingId = 0;
    }
    self.postMessage({ type: "synth-end", requestId });
  }

  if (!raw || activeRequestId !== requestId) return;

  const rawData =
    "data" in raw && raw.data instanceof Float32Array
      ? raw.data
      : raw.audio instanceof Float32Array
        ? raw.audio
        : new Float32Array(0);
  const sampleRate = raw.sampling_rate || 24000;
  const processed = processAudioChunk(rawData, sampleRate);
  if (processed.length === 0) return;

  self.postMessage(
    { type: "chunk", requestId, samples: processed, sampleRate },
    [processed.buffer],
  );
}

function enqueue(job: () => Promise<void>): void {
  workerQueue = workerQueue.then(job).catch(() => undefined);
}

self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const payload = event.data;

  if (payload.type === "cancel") {
    if (payload.requestId === activeRequestId) {
      activeRequestId = 0;
    }
    if (currentSynthesizingId === 0) {
      self.postMessage({ type: "cancelled", requestId: payload.requestId });
    }
    return;
  }

  if (payload.type === "finish-stream") {
    const { requestId } = payload;
    enqueue(async () => {
      if (activeRequestId === requestId) {
        self.postMessage({ type: "done", requestId });
      }
    });
    return;
  }

  if (payload.type === "speak-chunk") {
    const { requestId, text, voice = DEFAULT_KOKORO_VOICE } = payload;
    if (activeRequestId !== requestId) {
      activeRequestId = requestId;
    }
    enqueue(async () => {
      try {
        if (activeRequestId !== requestId) return;
        await getKokoroModel(requestId);
        if (activeRequestId !== requestId) return;
        self.postMessage({ type: "model-ready", requestId });
        const subChunks = splitSpeechChunks(text);
        for (const piece of subChunks) {
          if (activeRequestId !== requestId) break;
          await synthesizeAndPost(requestId, piece, voice);
        }
      } catch (err) {
        if (activeRequestId === requestId) {
          self.postMessage({
            type: "error",
            requestId,
            message: err instanceof Error ? err.message : String(err),
          });
        }
      }
    });
    return;
  }

  if (payload.type === "speak") {
    const { requestId, text, voice = DEFAULT_KOKORO_VOICE } = payload;
    activeRequestId = requestId;
    enqueue(async () => {
      try {
        if (activeRequestId !== requestId) return;
        await getKokoroModel(requestId);
        if (activeRequestId !== requestId) return;
        self.postMessage({ type: "model-ready", requestId });

        const chunks = splitSpeechChunks(text);
        for (const chunk of chunks) {
          if (activeRequestId !== requestId) break;
          await synthesizeAndPost(requestId, chunk, voice);
        }

        if (activeRequestId === requestId) {
          self.postMessage({ type: "done", requestId });
        }
      } catch (err) {
        if (activeRequestId === requestId) {
          self.postMessage({
            type: "error",
            requestId,
            message: err instanceof Error ? err.message : String(err),
          });
        }
      }
    });
  }
};
