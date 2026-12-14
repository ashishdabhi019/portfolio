/// <reference lib="webworker" />
import { env as hfEnv, pipeline } from "@huggingface/transformers";

const baseUrl = new URL(import.meta.env.BASE_URL || "/", self.location.origin).href;

if (import.meta.env.DEV && hfEnv?.backends?.onnx?.wasm) {
  hfEnv.backends.onnx.wasm.wasmPaths = {
    mjs: new URL("ort-tf/ort-wasm-simd-threaded.asyncify.mjs", baseUrl).href,
    wasm: new URL("ort-tf/ort-wasm-simd-threaded.asyncify.wasm", baseUrl).href,
  };
}

type WhisperModelId =
  | "onnx-community/whisper-small.en"
  | "onnx-community/whisper-base.en"
  | "onnx-community/whisper-tiny.en";

interface WarmRequest {
  type: "warm";
  modelId: WhisperModelId;
}

interface TranscribeRequest {
  type: "transcribe";
  requestId: number;
  modelId: WhisperModelId;
  audio: Float32Array;
}

type WorkerRequest = WarmRequest | TranscribeRequest;

type AsrPipeline = (
  audio: Float32Array,
  options?: {
    return_timestamps?: boolean;
    chunk_length_s?: number;
    stride_length_s?: number;
    no_repeat_ngram_size?: number;
  },
) => Promise<{ text?: string } | Array<{ text?: string }>>;

const pipelineCache = new Map<WhisperModelId, Promise<AsrPipeline>>();

function makeProgressCallback(requestId?: number) {
  const fileProgress = new Map<string, { loaded: number; total: number }>();
  let maxFraction = 0;
  let lastPct = -1;

  return (info: { status?: string; file?: string; loaded?: number; total?: number }) => {
    if (!requestId) return;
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
      if (pct !== lastPct) {
        lastPct = pct;
        self.postMessage({ type: "progress", requestId, progress: fraction });
      }
    }
  };
}

async function getWhisperPipeline(
  modelId: WhisperModelId,
  requestId?: number,
): Promise<AsrPipeline> {
  const existing = pipelineCache.get(modelId);
  if (existing) return existing;

  const loader = pipeline("automatic-speech-recognition", modelId, {
    dtype: "q8",
    device: "wasm",
    progress_callback: makeProgressCallback(requestId),
  })
    .then((pipe) => pipe as unknown as AsrPipeline)
    .catch((err) => {
      pipelineCache.delete(modelId);
      throw err;
    });

  pipelineCache.set(modelId, loader);
  return loader;
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const payload = event.data;

  if (payload.type === "warm") {
    void getWhisperPipeline(payload.modelId).catch(() => undefined);
    return;
  }

  if (payload.type !== "transcribe") return;

  try {
    const recognizer = await getWhisperPipeline(payload.modelId, payload.requestId);
    const isLongClip = payload.audio.length > 28 * 16000;
    const options: {
      return_timestamps: boolean;
      no_repeat_ngram_size: number;
      chunk_length_s?: number;
      stride_length_s?: number;
    } = {
      return_timestamps: false,
      no_repeat_ngram_size: 3,
      ...(isLongClip ? { chunk_length_s: 30, stride_length_s: 5 } : {}),
    };

    const result = await recognizer(payload.audio, options);
    const text = Array.isArray(result)
      ? result.map((r) => r.text ?? "").join(" ").trim()
      : (result?.text ?? "").trim();

    self.postMessage({
      type: "result",
      requestId: payload.requestId,
      text,
    });
  } catch (err) {
    self.postMessage({
      type: "error",
      requestId: payload.requestId,
      message: err instanceof Error ? err.message : String(err),
    });
  }
};
