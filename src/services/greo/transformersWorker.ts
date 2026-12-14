/// <reference lib="webworker" />
import {
  AutoModelForCausalLM,
  AutoTokenizer,
  InterruptableStoppingCriteria,
  TextStreamer,
} from "@huggingface/transformers";

interface LoadRequest {
  type: "load";
  modelId: string;
  dtype: "q4" | "q4f16" | "q8";
  device: "wasm" | "webgpu";
}

interface GenerateRequest {
  type: "generate";
  messages: Array<{ role: "system" | "user" | "assistant"; content: string }>;
  maxNewTokens: number;
  temperature: number;
}

interface InterruptRequest {
  type: "interrupt";
}

interface UnloadRequest {
  type: "unload";
}

type WorkerRequest = LoadRequest | GenerateRequest | InterruptRequest | UnloadRequest;

let tokenizer: Awaited<ReturnType<typeof AutoTokenizer.from_pretrained>> | null = null;
let model: Awaited<ReturnType<typeof AutoModelForCausalLM.from_pretrained>> | null = null;
const stoppingCriteria = new InterruptableStoppingCriteria();

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const payload = event.data;

  if (payload.type === "interrupt") {
    stoppingCriteria.interrupt();
    return;
  }

  if (payload.type === "unload") {
    try {
      await (model as unknown as { dispose?: () => Promise<void> })?.dispose?.();
    } catch {
      // Ignore disposal errors
    }
    tokenizer = null;
    model = null;
    self.postMessage({ type: "unloaded" });
    return;
  }

  if (payload.type === "load") {
    try {
      const fileProgress = new Map<string, { loaded: number; total: number }>();
      const progressCallback = (info: {
        status?: string;
        file?: string;
        loaded?: number;
        total?: number;
        progress?: number;
      }) => {
        if (info.status === "progress" && info.file) {
          fileProgress.set(info.file, {
            loaded: info.loaded ?? 0,
            total: info.total ?? 0,
          });
          let loadedSum = 0;
          let totalSum = 0;
          for (const entry of fileProgress.values()) {
            loadedSum += entry.loaded;
            totalSum += entry.total;
          }
          const fraction = totalSum > 0 ? loadedSum / totalSum : (info.progress ?? 0) / 100;
          self.postMessage({
            type: "progress",
            phase: "downloading",
            progress: Math.min(1, Math.max(0, fraction)),
            downloadedMB: Math.round(loadedSum / (1024 * 1024)),
            totalMB: Math.round(totalSum / (1024 * 1024)),
            text: `Downloading ${info.file}`,
          });
        } else if (info.status === "initiate" || info.status === "ready") {
          self.postMessage({
            type: "progress",
            phase: "initializing",
            progress: info.status === "ready" ? 1 : 0.98,
            text: info.status === "ready" ? "ONNX runtime ready" : "Initializing ONNX WASM session...",
          });
        }
      };

      tokenizer = await AutoTokenizer.from_pretrained(payload.modelId, {
        progress_callback: progressCallback,
      });

      model = await AutoModelForCausalLM.from_pretrained(payload.modelId, {
        device: payload.device,
        dtype: payload.dtype,
        progress_callback: progressCallback,
      });

      self.postMessage({ type: "loaded" });
    } catch (err) {
      self.postMessage({
        type: "error",
        message: err instanceof Error ? err.message : String(err),
      });
    }
    return;
  }

  if (payload.type === "generate") {
    if (!tokenizer || !model) {
      self.postMessage({ type: "error", message: "Transformers model is not loaded yet." });
      return;
    }

    stoppingCriteria.reset();
    try {
      const inputs = tokenizer.apply_chat_template(payload.messages, {
        add_generation_prompt: true,
        return_dict: true,
      }) as Record<string, unknown>;

      let tokenCount = 0;
      const streamer = new TextStreamer(tokenizer, {
        skip_prompt: true,
        skip_special_tokens: true,
        callback_function: (text: string) => {
          if (text) {
            self.postMessage({ type: "token", delta: text });
          }
        },
        token_callback_function: (tokens: bigint[]) => {
          tokenCount += tokens.length;
        },
      });

      await (model.generate as unknown as (opts: Record<string, unknown>) => Promise<unknown>)({
        ...inputs,
        max_new_tokens: payload.maxNewTokens,
        do_sample: payload.temperature > 0.05,
        temperature: payload.temperature > 0.05 ? payload.temperature : undefined,
        streamer,
        stopping_criteria: [stoppingCriteria],
      });

      self.postMessage({ type: "done", tokenCount });
    } catch (err) {
      self.postMessage({
        type: "error",
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }
};
