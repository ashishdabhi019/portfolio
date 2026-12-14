/**
 * Unified local inference manager running WebLLM (WebGPU) and Transformers.js (WASM CPU)
 * off the main UI thread inside Web Workers, with strict single-instance locking,
 * download cancellation, persistent browser cache inspection, and measured latency metrics.
 */

import type { MLCEngineInterface } from "@mlc-ai/web-llm";
import type {
  DeviceCapabilityReport,
  GreoEngineState,
  GreoMessageMetrics,
  GreoModelSpec,
  GreoProgressInfo,
} from "./greoTypes";
import { GREO_MODEL_CATALOG, getModelSpec } from "./modelCatalog";
import { inspectDeviceCapabilities } from "./deviceCapabilities";
import { stripReasoningTags } from "./greoPersona";
import {
  loadSavedModelId,
  saveSelectedModelId,
  type ChatPromptMessage,
} from "./conversationStore";

export interface EngineSnapshot {
  state: GreoEngineState;
  capabilities: DeviceCapabilityReport | null;
  selectedModelId: string | null;
  loadedModelId: string | null;
  cachedModelIds: string[];
  progress: GreoProgressInfo;
  error: string | null;
  lastMetrics: GreoMessageMetrics | null;
}

type SnapshotListener = (snapshot: EngineSnapshot) => void;

class GreoEngineManager {
  private listeners = new Set<SnapshotListener>();
  private webllmEngine: MLCEngineInterface | null = null;
  private webllmWorker: Worker | null = null;
  private tfWorker: Worker | null = null;
  private loadPromise: Promise<boolean> | null = null;
  private downloadAborted = false;
  private activeTfInterrupt = false;

  private snapshot: EngineSnapshot = {
    state: "idle",
    capabilities: null,
    selectedModelId: loadSavedModelId(),
    loadedModelId: null,
    cachedModelIds: [],
    progress: { phase: "idle", progress: 0, text: "" },
    error: null,
    lastMetrics: null,
  };

  subscribe(listener: SnapshotListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  getSnapshot(): EngineSnapshot {
    return { ...this.snapshot };
  }

  private update(patch: Partial<EngineSnapshot>): void {
    this.snapshot = { ...this.snapshot, ...patch };
    const snap = this.getSnapshot();
    for (const cb of this.listeners) cb(snap);
  }

  async detectEnvironment(): Promise<DeviceCapabilityReport> {
    const caps = await inspectDeviceCapabilities();
    const cached = await this.scanCachedModels();

    // Always auto-select the highest-quality safe model for this visitor's hardware
    const nextSelected = caps.recommendedModelId;
    if (nextSelected) {
      saveSelectedModelId(nextSelected);
    }

    const nextState: GreoEngineState =
      this.snapshot.loadedModelId && this.snapshot.state === "ready"
        ? "ready"
        : caps.canRunAnyLocalModel
          ? this.snapshot.state === "unsupported"
            ? "idle"
            : this.snapshot.state
          : "unsupported";

    this.update({
      capabilities: caps,
      selectedModelId: nextSelected,
      cachedModelIds: cached,
      state: nextState,
      error: !caps.canRunAnyLocalModel ? caps.unsupportedReason : this.snapshot.error,
    });
    return caps;
  }

  async scanCachedModels(): Promise<string[]> {
    const found: string[] = [];
    if (typeof caches === "undefined") return found;

    let cacheKeys: string[] = [];
    try {
      cacheKeys = await caches.keys();
    } catch {
      return found;
    }

    const hasWebLLMCache = cacheKeys.some((k) => k.includes("webllm"));
    if (hasWebLLMCache) {
      try {
        const { hasModelInCache, prebuiltAppConfig } = await import("@mlc-ai/web-llm");
        for (const model of GREO_MODEL_CATALOG) {
          if (model.engine === "webllm") {
            try {
              if (await hasModelInCache(model.runtimeModelId, prebuiltAppConfig)) {
                found.push(model.id);
              }
            } catch {
              // Ignore individual cache probe issues
            }
          }
        }
      } catch {
        // Ignore dynamic load issues during probe
      }
    }

    if (cacheKeys.includes("transformers-cache")) {
      try {
        const cache = await caches.open("transformers-cache");
        const keys = await cache.keys();
        for (const model of GREO_MODEL_CATALOG) {
          if (
            model.engine !== "webllm" &&
            keys.some((req) => req.url.includes("Qwen2.5-0.5B-Instruct"))
          ) {
            found.push(model.id);
          }
        }
      } catch {
        // Ignore
      }
    }
    return found;
  }

  selectModel(modelId: string): void {
    const spec = getModelSpec(modelId);
    if (!spec) return;
    saveSelectedModelId(modelId);
    this.update({ selectedModelId: modelId, error: null });
  }

  async initializeModel(modelIdOverride?: string): Promise<boolean> {
    if (this.loadPromise) {
      return this.loadPromise;
    }

    const caps = this.snapshot.capabilities || (await this.detectEnvironment());
    const targetId = modelIdOverride || this.snapshot.selectedModelId || caps.recommendedModelId;

    if (!targetId) {
      this.update({
        state: "unsupported",
        error: caps.unsupportedReason || "Device cannot safely run local models.",
      });
      return false;
    }

    const spec = getModelSpec(targetId);
    if (!spec || !caps.compatibleModelIds.includes(targetId)) {
      this.update({
        state: "error",
        error: `${spec?.label || "Selected model"} exceeds safe hardware memory limits on this device.`,
      });
      return false;
    }

    // Already loaded cleanly
    if (this.snapshot.loadedModelId === targetId && this.snapshot.state === "ready") {
      return true;
    }

    saveSelectedModelId(targetId);
    this.downloadAborted = false;

    this.loadPromise = this._runLoad(spec).finally(() => {
      this.loadPromise = null;
    });
    return this.loadPromise;
  }

  private async _runLoad(spec: GreoModelSpec): Promise<boolean> {
    const alreadyCached = this.snapshot.cachedModelIds.includes(spec.id);
    this.update({
      selectedModelId: spec.id,
      state: alreadyCached ? "initializing" : "downloading",
      error: null,
      progress: {
        phase: alreadyCached ? "initializing" : "downloading",
        progress: 0,
        cached: alreadyCached,
        text: alreadyCached ? "Getting the assistant ready..." : "Preparing Greo...",
      },
    });

    await this.unloadActiveEngine();

    const startedAt = performance.now();

    try {
      if (spec.engine === "webllm") {
        const { CreateWebWorkerMLCEngine, prebuiltAppConfig } = await import("@mlc-ai/web-llm");
        if (this.downloadAborted) return false;

        const worker = new Worker(new URL("./webllmWorker.ts", import.meta.url), {
          type: "module",
        });
        this.webllmWorker = worker;

        const engine = await CreateWebWorkerMLCEngine(worker, spec.runtimeModelId, {
          appConfig: prebuiltAppConfig,
          initProgressCallback: (report) => {
            if (this.downloadAborted) return;
            const textLower = report.text.toLowerCase();
            const isCompiling =
              alreadyCached ||
              textLower.includes("loading gpu") ||
              textLower.includes("finish") ||
              textLower.includes("compiling");

            const pairMatch = report.text.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*MB/i);
            const singleMatch = !pairMatch ? report.text.match(/(\d+(?:\.\d+)?)\s*MB/i) : null;
            const downloadedMB = pairMatch
              ? Math.round(Number(pairMatch[1]))
              : singleMatch
                ? Math.round(Number(singleMatch[1]))
                : undefined;
            const totalMB = pairMatch ? Math.round(Number(pairMatch[2])) : undefined;

            this.update({
              state: isCompiling ? "initializing" : "downloading",
              progress: {
                phase: isCompiling ? "initializing" : "downloading",
                progress: Math.min(1, Math.max(0, report.progress || 0)),
                cached: alreadyCached,
                downloadedMB,
                totalMB,
                text: isCompiling ? "Getting the assistant ready..." : "Preparing Greo...",
              },
            });
          },
        });

        if (this.downloadAborted) {
          await engine.unload().catch(() => {});
          worker.terminate();
          this.webllmWorker = null;
          return false;
        }

        this.webllmEngine = engine;
      } else {
        await this.loadTransformersWorker(spec, alreadyCached);
      }

      const initMs = Math.round(performance.now() - startedAt);
      const cached = await this.scanCachedModels();
      this.update({
        state: "ready",
        loadedModelId: spec.id,
        cachedModelIds: cached,
        progress: {
          phase: "idle",
          progress: 1,
          cached: true,
          text: "Greo is ready.",
        },
        lastMetrics: {
          modelId: spec.id,
          engine: spec.engine,
          ttftMs: initMs,
        },
      });
      return true;
    } catch {
      if (this.downloadAborted) {
        this.update({
          state: "paused",
          loadedModelId: null,
          progress: { phase: "idle", progress: 0, text: "Setup cancelled." },
        });
        return false;
      }
      await this.unloadActiveEngine();
      this.update({
        state: "error",
        loadedModelId: null,
        error: "Unable to finish local setup. Check connection or storage, then retry or use Quick answers.",
      });
      return false;
    }
  }

  private loadTransformersWorker(spec: GreoModelSpec, alreadyCached: boolean): Promise<void> {
    return new Promise((resolve, reject) => {
      const worker = new Worker(new URL("./transformersWorker.ts", import.meta.url), {
        type: "module",
      });
      this.tfWorker = worker;

      const onMsg = (ev: MessageEvent) => {
        const d = ev.data;
        if (d.type === "progress") {
          const isCompiling = alreadyCached || d.phase === "initializing";
          this.update({
            state: isCompiling ? "initializing" : "downloading",
            progress: {
              phase: isCompiling ? "initializing" : "downloading",
              progress: d.progress,
              cached: alreadyCached,
              text: isCompiling ? "Getting the assistant ready..." : "Preparing Greo...",
              downloadedMB: d.downloadedMB,
              totalMB: d.totalMB,
            },
          });
        } else if (d.type === "loaded") {
          cleanup();
          resolve();
        } else if (d.type === "error") {
          cleanup();
          reject(new Error(d.message || "Transformers worker load error"));
        }
      };

      const onErr = (ev: ErrorEvent) => {
        cleanup();
        reject(new Error(ev.message || "Web Worker crashed"));
      };

      const cleanup = () => {
        worker.removeEventListener("message", onMsg);
        worker.removeEventListener("error", onErr);
      };

      worker.addEventListener("message", onMsg);
      worker.addEventListener("error", onErr);
      worker.postMessage({
        type: "load",
        modelId: spec.runtimeModelId,
        dtype: spec.dtype || "q8",
        device: "wasm",
      });
    });
  }

  cancelDownload(): void {
    if (!this.loadPromise) return;
    this.downloadAborted = true;
    this.loadPromise = null;
    if (this.webllmWorker) {
      this.webllmWorker.terminate();
      this.webllmWorker = null;
      this.webllmEngine = null;
    }
    if (this.tfWorker) {
      this.tfWorker.terminate();
      this.tfWorker = null;
    }
    this.update({
      state: "paused",
      loadedModelId: null,
      progress: { phase: "idle", progress: 0, text: "Download paused/cancelled." },
    });
  }

  async unloadActiveEngine(): Promise<void> {
    try {
      if (this.webllmEngine) {
        await this.webllmEngine.unload();
        this.webllmEngine = null;
      }
    } catch {
      // Ignore WebGPU disposal warnings
    }
    if (this.webllmWorker) {
      this.webllmWorker.terminate();
      this.webllmWorker = null;
    }
    if (this.tfWorker) {
      this.tfWorker.postMessage({ type: "unload" });
      this.tfWorker.terminate();
      this.tfWorker = null;
    }
    if (this.snapshot.loadedModelId) {
      this.update({
        loadedModelId: null,
        state: this.snapshot.capabilities?.canRunAnyLocalModel ? "idle" : "unsupported",
      });
    }
  }

  async clearCachedModel(modelId?: string): Promise<void> {
    await this.unloadActiveEngine();
    const targets = modelId
      ? GREO_MODEL_CATALOG.filter((m) => m.id === modelId)
      : [...GREO_MODEL_CATALOG];

    const webllmTargets = targets.filter((t) => t.engine === "webllm");
    if (webllmTargets.length > 0) {
      try {
        const { deleteModelAllInfoInCache, prebuiltAppConfig } = await import("@mlc-ai/web-llm");
        for (const spec of webllmTargets) {
          try {
            await deleteModelAllInfoInCache(spec.runtimeModelId, prebuiltAppConfig);
          } catch {
            // Ignore individual deletion failure
          }
        }
      } catch {
        // Fallback: purge WebLLM cache buckets cleanly if import fails
        if (!modelId && typeof caches !== "undefined") {
          for (const scope of ["webllm/model", "webllm/config", "webllm/wasm"]) {
            await caches.delete(scope).catch(() => {});
          }
        }
      }
    }

    if (!modelId && typeof caches !== "undefined") {
      try {
        await caches.delete("transformers-cache");
      } catch {
        // Ignore
      }
    }

    const cached = await this.scanCachedModels();
    this.update({
      cachedModelIds: cached,
      state: this.snapshot.capabilities?.canRunAnyLocalModel ? "idle" : "unsupported",
      progress: { phase: "idle", progress: 0, text: "Browser model cache cleared." },
    });
  }

  stopGeneration(): void {
    if (this.webllmEngine) {
      try {
        void this.webllmEngine.interruptGenerate();
      } catch {
        // Ignore
      }
    }
    if (this.tfWorker) {
      this.activeTfInterrupt = true;
      this.tfWorker.postMessage({ type: "interrupt" });
    }
  }

  async generateStream(params: {
    messages: ChatPromptMessage[];
    onToken: (cleanFullText: string) => void;
    temperature?: number;
    maxTokens?: number;
  }): Promise<{ text: string; metrics: GreoMessageMetrics }> {
    const modelId = this.snapshot.loadedModelId;
    const spec = getModelSpec(modelId);
    if (!modelId || !spec) {
      throw new Error("Local model is not loaded yet.");
    }

    const start = performance.now();
    let firstTokenAt: number | null = null;
    let rawOutput = "";
    let tokensGenerated = 0;

    // Separate model-specific reasoning control from shared Greo system personality
    const adaptedMessages = spec.isQwen3Reasoning
      ? params.messages.map((m, idx) =>
          idx === params.messages.length - 1 && m.role === "user"
            ? { ...m, content: `${m.content}\n/no_think` }
            : m,
        )
      : params.messages;

    this.update({ state: "generating", error: null });

    try {
      if (spec.engine === "webllm" && this.webllmEngine) {
        const extraBody = spec.isQwen3Reasoning
          ? ({ enable_thinking: false } as Record<string, unknown>)
          : undefined;

        const stream = await this.webllmEngine.chat.completions.create({
          messages: adaptedMessages,
          stream: true,
          temperature: params.temperature ?? 0.55,
          max_tokens: params.maxTokens ?? 320,
          stream_options: { include_usage: true },
          ...(extraBody ? { extra_body: extraBody } : {}),
        } as Parameters<MLCEngineInterface["chat"]["completions"]["create"]>[0]);

        for await (const chunk of stream as AsyncIterable<{
          choices: Array<{ delta?: { content?: string } }>;
          usage?: { completion_tokens?: number };
        }>) {
          const delta = chunk.choices?.[0]?.delta?.content;
          if (delta) {
            if (firstTokenAt === null) firstTokenAt = performance.now();
            rawOutput += delta;
            tokensGenerated++;
            params.onToken(stripReasoningTags(rawOutput));
          }
          if (chunk.usage?.completion_tokens) {
            tokensGenerated = chunk.usage.completion_tokens;
          }
        }
      } else if (this.tfWorker) {
        this.activeTfInterrupt = false;
        const worker = this.tfWorker;

        const resultTokens = await new Promise<number>((resolve, reject) => {
          const onMsg = (ev: MessageEvent) => {
            const d = ev.data;
            if (d.type === "token") {
              if (firstTokenAt === null) firstTokenAt = performance.now();
              rawOutput += d.delta;
              tokensGenerated++;
              params.onToken(stripReasoningTags(rawOutput));
            } else if (d.type === "done") {
              cleanup();
              resolve(d.tokenCount || tokensGenerated);
            } else if (d.type === "error") {
              cleanup();
              reject(new Error(d.message || "Generation failed"));
            }
          };
          const cleanup = () => worker.removeEventListener("message", onMsg);
          worker.addEventListener("message", onMsg);
          worker.postMessage({
            type: "generate",
            messages: adaptedMessages,
            maxNewTokens: params.maxTokens ?? 320,
            temperature: params.temperature ?? 0.55,
          });
        });
        if (!this.activeTfInterrupt) tokensGenerated = resultTokens;
      }

      const end = performance.now();
      const totalMs = Math.round(end - start);
      const ttftMs = firstTokenAt !== null ? Math.round(firstTokenAt - start) : totalMs;
      const genSec = Math.max(0.05, (end - (firstTokenAt || start)) / 1000);
      const tps = Number((tokensGenerated / genSec).toFixed(1));

      const metrics: GreoMessageMetrics = {
        modelId: spec.id,
        engine: spec.engine,
        ttftMs,
        totalMs,
        generatedTokens: tokensGenerated,
        tokensPerSec: tps,
      };
      this.update({ state: "ready", lastMetrics: metrics });
      return { text: stripReasoningTags(rawOutput), metrics };
    } catch (err) {
      this.update({
        state: this.snapshot.loadedModelId ? "ready" : "error",
        error: err instanceof Error ? err.message : "Local generation stopped or failed.",
      });
      throw err;
    }
  }
}

export const greoEngine = new GreoEngineManager();
