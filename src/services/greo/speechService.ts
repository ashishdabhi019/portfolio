/**
 * Free on-device English voice synthesis service for Greo powered by Kokoro-82M (ONNX).
 * Supports 2 Kokoro voices (Heart female & Fenrir male),
 * instant sample previews, lazy on-demand worker loading, sentence-level streaming TTS
 * during LLM generation, natural punctuation/abbreviation expansion, and gapless playback.
 */

export type SpeechStatus = "idle" | "loading" | "speaking" | "error";
export type GreoVoiceId = "af_heart" | "am_fenrir";

export interface GreoVoiceOption {
  id: GreoVoiceId;
  name: string;
  role: "Woman" | "Man";
  tone: string;
}

export const GREO_VOICE_OPTIONS: readonly GreoVoiceOption[] = [
  { id: "af_heart", name: "Heart", role: "Woman", tone: "Warm" },
  { id: "am_fenrir", name: "Fenrir", role: "Man", tone: "Crisp" },
];

export interface SpeechSnapshot {
  supported: boolean;
  status: SpeechStatus;
  voiceId: GreoVoiceId;
  activeMessageId: string | null;
  previewVoiceId: GreoVoiceId | null;
  loadProgress: number | null;
  notice: string | null;
}

type SpeechListener = (snapshot: SpeechSnapshot) => void;

type WorkerOutbound =
  | { type: "progress"; requestId: number; progress: number }
  | { type: "model-ready"; requestId: number }
  | { type: "synth-start"; requestId: number }
  | { type: "synth-end"; requestId: number }
  | { type: "cancelled"; requestId: number }
  | { type: "chunk"; requestId: number; samples: Float32Array; sampleRate: number }
  | { type: "done"; requestId: number }
  | { type: "error"; requestId: number; message: string };

const VOICE_STORAGE_KEY = "greo_voice_id_v4";

function loadSavedVoiceId(): GreoVoiceId {
  try {
    const raw = localStorage.getItem(VOICE_STORAGE_KEY);
    if (raw === "af_heart" || raw === "am_fenrir") {
      return raw;
    }
  } catch {
    // Ignore restricted storage environments
  }
  return "af_heart";
}

function saveVoiceId(id: GreoVoiceId): void {
  try {
    localStorage.setItem(VOICE_STORAGE_KEY, id);
  } catch {
    // Ignore restricted storage environments
  }
}

/**
 * Strip markdown cleanly for Copy (`forSpeech=false`), or normalize English prose,
 * numbers, abbreviations, tech acronyms, headings, and punctuation cleanly so Kokoro
 * speaks continuously with zero awkward pauses on commas, periods, newlines, or ':' (`forSpeech=true`).
 */
export function markdownToReadableText(markdown: string, forSpeech = false): string {
  let out = markdown;
  if (forSpeech) {
    out = out
      .replace(/```[\s\S]*?```/g, " Code example omitted. ")
      .replace(/https?:\/\/(?:www\.)?/gi, "")
      // Expand common abbreviations & numbers cleanly for natural English cadence
      .replace(/\bDr\.\s+/g, "Doctor ")
      .replace(/\bMr\.\s+/g, "Mister ")
      .replace(/\bMs\.\s+/g, "Miss ")
      .replace(/\bMrs\.\s+/g, "Misses ")
      .replace(/\be\.g\.,?\s*/gi, "for example, ")
      .replace(/\bi\.e\.,?\s*/gi, "that is, ")
      .replace(/\betc\.(?=\s|$)/gi, "etcetera")
      .replace(/\bvs\.\s+/gi, "versus ")
      .replace(/\bapprox\.\s+/gi, "approximately ")
      .replace(/\bB\.E\.\b/g, "B E")
      .replace(/\bL\.J\.\b/g, "L J")
      .replace(/\bR\.A\.\b/g, "R A")
      .replace(/(\d+)\s*-\s*(\d+)/g, "$1 to $2")
      .replace(/(\d+(?:\.\d+)?)%/g, "$1 percent")
      .replace(/(\d+)\+/g, "$1 plus")
      .replace(/<(\d+)ms\b/gi, "under $1 milliseconds")
      .replace(/(\d+)ms\b/gi, "$1 milliseconds")
      .replace(/\s*->\s*/g, " to ")
      // Technical pronunciation normalizations so Kokoro reads naturally
      .replace(/\bRAG\b/g, "Rag")
      .replace(/\bFAISS\b/g, "Fayce")
      .replace(/\bSaaS\b/g, "Sass")
      .replace(/\bLoRA\b/g, "Lora")
      .replace(/\bYOLOv(\d+)\b/gi, "Yolo v $1")
      .replace(/\bNext\.js\b/gi, "Next JS")
      .replace(/\bNode\.js\b/gi, "Node JS")
      .replace(/\bReact\.js\b/gi, "React JS")
      .replace(/\bFastAPI\b/g, "Fast API")
      .replace(/\bPyTorch\b/gi, "Pie Torch")
      .replace(/\bCI\/CD\b/g, "C I C D")
      .replace(/\bAI\/ML\b/g, "AI and ML")
      .replace(/\bUI\/UX\b/g, "UI and UX")
      .replace(/\b([A-Za-z]{2,})\/([A-Za-z]{2,})\b/g, "$1 or $2")
      .replace(/\p{Extended_Pictographic}/gu, "");
  } else {
    out = out.replace(/```[\w-]*\n?([\s\S]*?)```/g, "$1");
  }

  out = out
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+•]\s+/gm, forSpeech ? "" : "• ");

  if (forSpeech) {
    const rawLines = out
      // Preserve numbered list items cleanly (e.g. "1. Rag:" -> "1, Rag:") without leaving
      // a trailing period that splits the item number from its label or creates long pauses.
      .replace(/^\s*(\d{1,2})[.)]\s+/gm, "$1, ")
      .replace(/(?<=:\s+|\s{2,})(\d{1,2})[.)]\s+(?=[A-Za-z*`[])/g, "$1, ")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/_([^_]+)_/g, "$1")
      // Phonetic respelling so English Kokoro pronounces આશિષ ડાભી naturally ("AA-shish DAA-bee")
      .replace(/ashishdabhi/gi, "Aashish Daabee")
      .replace(/(?<![A-Za-z])ashish(?![A-Za-z])|આશિષ/gi, "Aashish")
      .replace(/(?<![A-Za-z])dabhi(?![A-Za-z])|ડાભી/gi, "Daabee")
      .replace(/\|/g, " ")
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);

    // Join headings, colon intros, and bullet items seamlessly with commas so
    // TTS maintains natural human rhythm without dropping into silence between lines.
    const joined: string[] = [];
    for (let i = 0; i < rawLines.length; i++) {
      let current = rawLines[i];
      let hasColonTail = /[:;—–]\s*$/.test(current);
      let shouldAttachNext =
        i + 1 < rawLines.length &&
        (hasColonTail || (current.length <= 68 && !/[.!?]$/.test(current)));

      while (shouldAttachNext && i + 1 < rawLines.length) {
        const cleanCurrent = current.replace(/[:;—–,]\s*$/, "").trim();
        const nextLine = rawLines[++i];
        current = `${cleanCurrent}, ${nextLine}`;
        hasColonTail = /[:;—–]\s*$/.test(current);
        shouldAttachNext =
          i + 1 < rawLines.length &&
          (hasColonTail || (current.length <= 68 && !/[.!?]$/.test(current)));
      }

      const smoothed = current
        .replace(/\s*\(([^()]{1,42})\)\s*:/g, ", $1,")
        .replace(/\s*\(([^()]{1,42})\)/g, ", $1,")
        .replace(/\s*:\s+/g, ", ")
        .replace(/(?<=[A-Za-z)])\s*:(?=\s|$)/g, ",")
        .replace(/\s*[—–]\s*/g, ", ")
        .replace(/\s+,/g, ",")
        .replace(/,\s*,+/g, ",")
        .replace(/\s+/g, " ")
        .replace(/,\s*([.!?])/g, "$1")
        .replace(/[:;]\s*$/, "")
        .trim();

      if (smoothed) {
        joined.push(/[.!?,]$/.test(smoothed) ? smoothed : `${smoothed}.`);
      }
    }

    return joined.join(" ");
  }

  return out
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/\|/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === "undefined") return null;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext ||
    null
  );
}

class GreoSpeechService {
  private listeners = new Set<SpeechListener>();
  private worker: Worker | null = null;
  private audioCtx: AudioContext | null = null;
  private scheduledSources = new Set<AudioBufferSourceNode>();
  private activeSourceText: string | null = null;
  private nextStartTime = 0;
  private currentSessionId = 0;
  private workerDone = false;
  private isSynthesizing = false;
  private awaitingCancelledFinish = false;
  private cancelResetTimer: number | null = null;

  // Incremental sentence-streaming cursor during active LLM generation
  private streamMessageId: string | null = null;
  private streamSessionId = 0;
  private streamSpokenChars = 0;

  private state: SpeechSnapshot = {
    supported:
      typeof window !== "undefined" &&
      typeof Worker !== "undefined" &&
      getAudioContextConstructor() !== null,
    status: "idle",
    voiceId: loadSavedVoiceId(),
    activeMessageId: null,
    previewVoiceId: null,
    loadProgress: null,
    notice: null,
  };

  private emit(): void {
    const snap = this.getSnapshot();
    for (const cb of this.listeners) {
      cb(snap);
    }
  }

  getSnapshot(): SpeechSnapshot {
    return { ...this.state };
  }

  subscribe(listener: SpeechListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  setVoice(voiceId: GreoVoiceId): void {
    if (this.state.voiceId === voiceId) return;
    saveVoiceId(voiceId);
    const activeMsgId = this.state.activeMessageId;
    const activeMarkdown = this.activeSourceText;
    const wasMessageActive =
      activeMsgId !== null &&
      activeMarkdown !== null &&
      this.state.previewVoiceId === null &&
      (this.state.status === "speaking" || this.state.status === "loading");

    this.state = { ...this.state, voiceId };
    this.emit();

    // Seamlessly switch voice mid-conversation without dropping the response
    if (wasMessageActive && activeMsgId && activeMarkdown) {
      this.speak(activeMsgId, activeMarkdown);
    }
  }

  previewVoice(voiceId: GreoVoiceId): void {
    if (!this.state.supported) return;
    const option = GREO_VOICE_OPTIONS.find((v) => v.id === voiceId);
    if (!option) return;

    this.setVoice(voiceId);
    this.stop();

    const ctx = this.unlockAudioContext();
    if (!ctx) return;

    this.currentSessionId += 1;
    const sessionId = this.currentSessionId;
    this.workerDone = false;
    this.nextStartTime = ctx.currentTime;

    const sampleLine =
      option.role === "Woman"
        ? `Hi, I'm ${option.name}. Ready whenever you are.`
        : `Hey, I'm ${option.name}. Ready whenever you are.`;

    this.state = {
      ...this.state,
      status: "loading",
      activeMessageId: null,
      previewVoiceId: voiceId,
      loadProgress: 0,
      notice: null,
    };
    this.emit();

    this.postToWorker({
      type: "speak",
      requestId: sessionId,
      text: sampleLine,
      voice: voiceId,
    });
  }

  private clearCancelResetTimer(): void {
    if (this.cancelResetTimer !== null) {
      window.clearTimeout(this.cancelResetTimer);
      this.cancelResetTimer = null;
    }
  }

  private postToWorker(payload: {
    type: "speak" | "speak-chunk" | "finish-stream";
    requestId: number;
    text?: string;
    voice?: GreoVoiceId;
  }): void {
    const worker = this.ensureWorker();
    worker.postMessage(payload);

    // If a prior WASM synthesis is wedged in CPU inference, reset the worker
    // cleanly after a brief 750ms grace window so the new request never stalls for minutes.
    if (this.awaitingCancelledFinish && this.cancelResetTimer === null && payload.type !== "finish-stream") {
      const targetRequestId = payload.requestId;
      this.cancelResetTimer = window.setTimeout(() => {
        this.cancelResetTimer = null;
        if (
          this.awaitingCancelledFinish &&
          this.currentSessionId === targetRequestId &&
          this.worker === worker
        ) {
          this.awaitingCancelledFinish = false;
          this.isSynthesizing = false;
          worker.terminate();
          this.worker = null;
          this.ensureWorker().postMessage(payload);
        }
      }, 750);
    }
  }

  private unlockAudioContext(): AudioContext | null {
    const Ctor = getAudioContextConstructor();
    if (!Ctor) return null;

    if (!this.audioCtx || this.audioCtx.state === "closed") {
      this.audioCtx = new Ctor();
    }
    if (this.audioCtx.state !== "running") {
      void this.audioCtx.resume().catch(() => undefined);
    }

    // Unlock audio hardware synchronously on the visitor's gesture (required for iOS Safari)
    try {
      const silent = this.audioCtx.createBuffer(1, 1, 22050);
      const src = this.audioCtx.createBufferSource();
      src.buffer = silent;
      src.connect(this.audioCtx.destination);
      src.start(0);
    } catch {
      // Ignore transitioning state
    }

    return this.audioCtx;
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    const worker = new Worker(new URL("./ttsWorker.ts", import.meta.url), {
      type: "module",
    });

    worker.onmessage = (event: MessageEvent<WorkerOutbound>) => {
      const msg = event.data;
      if (msg.type === "synth-start") {
        if (msg.requestId === this.currentSessionId) {
          this.isSynthesizing = true;
          this.awaitingCancelledFinish = false;
          this.clearCancelResetTimer();
        }
        return;
      }

      if (msg.type === "synth-end" || msg.type === "cancelled") {
        this.isSynthesizing = false;
        this.awaitingCancelledFinish = false;
        this.clearCancelResetTimer();
        return;
      }

      if (msg.requestId !== this.currentSessionId) return;

      if (msg.type === "progress") {
        this.clearCancelResetTimer();
        if (this.state.status === "loading") {
          this.state = { ...this.state, loadProgress: msg.progress };
          this.emit();
        }
        return;
      }

      if (msg.type === "model-ready") {
        this.awaitingCancelledFinish = false;
        this.clearCancelResetTimer();
        this.state = { ...this.state, loadProgress: 1 };
        this.emit();
        return;
      }

      if (msg.type === "chunk") {
        this.awaitingCancelledFinish = false;
        this.clearCancelResetTimer();
        this.scheduleAudioBuffer(msg.requestId, msg.samples, msg.sampleRate);
        return;
      }

      if (msg.type === "done") {
        this.workerDone = true;
        if (this.scheduledSources.size === 0 && this.state.status !== "idle") {
          this.resetToIdle();
        }
        return;
      }

      if (msg.type === "error") {
        this.clearAudioQueue();
        this.state = {
          ...this.state,
          status: "error",
          previewVoiceId: null,
          loadProgress: null,
          notice: "Voice synthesis failed.",
        };
        this.emit();
      }
    };

    worker.onerror = () => {
      this.clearAudioQueue();
      if (this.state.activeMessageId || this.state.previewVoiceId) {
        this.state = {
          ...this.state,
          status: "error",
          previewVoiceId: null,
          loadProgress: null,
          notice: "Voice unavailable.",
        };
        this.emit();
      }
    };

    this.worker = worker;
    return worker;
  }

  private scheduleAudioBuffer(
    sessionId: number,
    samples: Float32Array,
    sampleRate: number,
  ): void {
    if (sessionId !== this.currentSessionId || !this.audioCtx) return;

    const ctx = this.audioCtx;
    if (ctx.state !== "running") {
      void ctx.resume().catch(() => undefined);
    }

    const buffer = ctx.createBuffer(1, samples.length, sampleRate);
    buffer.getChannelData(0).set(samples);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const isOpening = this.scheduledSources.size === 0 && this.state.status !== "speaking";
    // 10ms micro-overlap pairs with worker 10ms edge taper for seamless unbroken speech
    const startAt = isOpening
      ? ctx.currentTime + 0.025
      : Math.max(ctx.currentTime + 0.008, this.nextStartTime - 0.01);

    this.nextStartTime = startAt + buffer.duration;
    this.scheduledSources.add(source);

    if (this.state.status !== "speaking") {
      this.state = {
        ...this.state,
        status: "speaking",
        loadProgress: null,
        notice: null,
      };
      this.emit();
    }

    source.onended = () => {
      this.scheduledSources.delete(source);
      try {
        source.disconnect();
      } catch {
        // Ignore already disconnected source
      }
      if (
        this.workerDone &&
        this.scheduledSources.size === 0 &&
        sessionId === this.currentSessionId
      ) {
        this.resetToIdle();
      }
    };

    source.start(startAt);
  }

  private resetToIdle(): void {
    this.activeSourceText = null;
    this.streamMessageId = null;
    this.streamSessionId = 0;
    this.streamSpokenChars = 0;
    this.state = {
      ...this.state,
      status: "idle",
      activeMessageId: null,
      previewVoiceId: null,
      loadProgress: null,
      notice: null,
    };
    this.emit();
  }

  private clearAudioQueue(): void {
    for (const source of this.scheduledSources) {
      source.onended = null;
      try {
        source.stop();
      } catch {
        // Ignore already stopped source
      }
      try {
        source.disconnect();
      } catch {
        // Ignore already disconnected source
      }
    }
    this.scheduledSources.clear();
    this.nextStartTime = 0;
  }

  /** Begin sentence-by-sentence streaming voice synthesis alongside token generation */
  startStreamingSpeech(messageId: string): void {
    if (!this.state.supported) return;
    this.stop();

    const ctx = this.unlockAudioContext();
    if (!ctx) return;

    this.currentSessionId += 1;
    const sessionId = this.currentSessionId;
    this.workerDone = false;
    this.activeSourceText = "";
    this.nextStartTime = ctx.currentTime;

    this.streamMessageId = messageId;
    this.streamSessionId = sessionId;
    this.streamSpokenChars = 0;

    this.state = {
      ...this.state,
      status: "loading",
      activeMessageId: messageId,
      previewVoiceId: null,
      loadProgress: 0,
      notice: null,
    };
    this.emit();
  }

  /** Inspect streaming markdown; commit complete natural English sentences as soon as ready */
  pushStreamingMarkdown(messageId: string, fullMarkdownSoFar: string): void {
    if (
      this.streamMessageId !== messageId ||
      this.streamSessionId !== this.currentSessionId ||
      this.currentSessionId === 0
    ) {
      return;
    }
    this.activeSourceText = fullMarkdownSoFar;

    // Avoid cutting inside an unclosed fenced code block
    const unclosedFence = (fullMarkdownSoFar.match(/```/g) || []).length % 2 === 1;
    if (unclosedFence) return;

    const unseen = fullMarkdownSoFar.slice(this.streamSpokenChars);
    if (!unseen.trim()) return;

    // Look for a stable sentence boundary (. ! ? or paragraph break) past an opening threshold
    const minChars = this.streamSpokenChars === 0 ? 48 : 36;
    const match = unseen.match(/[.!?](?:\s+|\n+)|\n\n+/);
    let splitLen = 0;
    if (match && match.index !== undefined) {
      const candidateEnd = match.index + match[0].length;
      if (candidateEnd >= minChars) {
        splitLen = candidateEnd;
      }
    } else if (this.streamSpokenChars === 0 && unseen.length >= 96) {
      const clauseMatch = unseen.match(/[,;]\s+/);
      if (clauseMatch && clauseMatch.index !== undefined && clauseMatch.index >= 48) {
        splitLen = clauseMatch.index + clauseMatch[0].length;
      }
    }

    if (splitLen <= 0) return;

    const rawSlice = unseen.slice(0, splitLen);
    this.streamSpokenChars += splitLen;
    const cleanSpeech = markdownToReadableText(rawSlice, true);
    if (!cleanSpeech) return;

    this.postToWorker({
      type: "speak-chunk",
      requestId: this.streamSessionId,
      text: cleanSpeech,
      voice: this.state.voiceId,
    });
  }

  /** Flush remaining tail text once generation completes */
  finishStreamingSpeech(messageId: string, finalMarkdown: string): void {
    if (
      this.streamMessageId !== messageId ||
      this.streamSessionId !== this.currentSessionId ||
      this.currentSessionId === 0
    ) {
      return;
    }

    this.activeSourceText = finalMarkdown;
    const tailRaw = finalMarkdown.slice(this.streamSpokenChars);
    this.streamSpokenChars = finalMarkdown.length;

    const tailSpeech = markdownToReadableText(tailRaw, true);
    if (tailSpeech) {
      this.postToWorker({
        type: "speak-chunk",
        requestId: this.streamSessionId,
        text: tailSpeech,
        voice: this.state.voiceId,
      });
    }
    this.postToWorker({
      type: "finish-stream",
      requestId: this.streamSessionId,
    });
    this.streamMessageId = null;
  }

  speak(messageId: string, markdownText: string): void {
    if (!this.state.supported) {
      this.state = {
        ...this.state,
        status: "error",
        activeMessageId: messageId,
        notice: "Audio playback unsupported.",
      };
      this.emit();
      return;
    }

    const readable = markdownToReadableText(markdownText, true);
    if (!readable) return;

    this.stop();

    const ctx = this.unlockAudioContext();
    if (!ctx) return;

    this.currentSessionId += 1;
    const sessionId = this.currentSessionId;
    this.workerDone = false;
    this.activeSourceText = markdownText;
    this.nextStartTime = ctx.currentTime;

    this.state = {
      ...this.state,
      status: "loading",
      activeMessageId: messageId,
      previewVoiceId: null,
      loadProgress: 0,
      notice: null,
    };
    this.emit();

    this.postToWorker({
      type: "speak",
      requestId: sessionId,
      text: readable,
      voice: this.state.voiceId,
    });
  }

  stop(): void {
    const prevId = this.currentSessionId;
    this.currentSessionId += 1;
    this.workerDone = false;
    this.activeSourceText = null;
    this.streamMessageId = null;
    this.streamSessionId = 0;
    this.streamSpokenChars = 0;
    this.clearCancelResetTimer();
    this.clearAudioQueue();

    if (this.worker && prevId > 0) {
      if (this.isSynthesizing) {
        this.awaitingCancelledFinish = true;
      }
      this.worker.postMessage({ type: "cancel", requestId: prevId });
    }

    if (
      this.state.activeMessageId !== null ||
      this.state.previewVoiceId !== null ||
      this.state.status !== "idle" ||
      this.state.notice !== null
    ) {
      this.state = {
        ...this.state,
        status: "idle",
        activeMessageId: null,
        previewVoiceId: null,
        loadProgress: null,
        notice: null,
      };
      this.emit();
    }
  }
}

export const greoSpeech = new GreoSpeechService();
