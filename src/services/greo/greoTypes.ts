/**
 * Core types for Greo local in-browser AI inference and chat UI.
 */

export type GreoRuntimeBackend = "webllm" | "transformers-webgpu" | "transformers-wasm";

export type GreoEngineState =
  | "idle"
  | "initializing"
  | "downloading"
  | "ready"
  | "generating"
  | "paused"
  | "unsupported"
  | "error";

export interface GreoModelSpec {
  /** Stable internal identifier */
  id: string;
  /** Human-readable display name */
  label: string;
  /** Model family tag */
  family: "Qwen2.5" | "Qwen3";
  /** Parameter size label */
  params: string;
  /** Verified license identifier */
  license: "Apache-2.0";
  /** Primary execution engine */
  engine: GreoRuntimeBackend;
  /** Exact upstream model identifier for WebLLM prebuiltAppConfig or Hugging Face Hub */
  runtimeModelId: string;
  /** Optional quantization flag for Transformers.js */
  dtype?: "q4f16" | "q4" | "q8";
  /** Approximate network download size in MB */
  approxDownloadMB: number;
  /** Estimated total memory/VRAM footprint in MB */
  estimatedMemoryMB: number;
  /** Whether FP16 shader support is required (e.g. q4f16_1) */
  requiresFp16?: boolean;
  /** Whether WebGPU is required */
  requiresWebGPU: boolean;
  /** Minimum safe device memory (GB) heuristic */
  minDeviceMemoryGB: number;
  /** Minimum WebGPU maxBufferSize (MB) */
  minBufferMB: number;
  /** Max context window passed to generator */
  maxContextTokens: number;
  /** Whether Qwen3 thinking mode needs explicit suppression */
  isQwen3Reasoning?: boolean;
  /** Concise tradeoff summary shown in model picker */
  summary: string;
}

export interface DeviceCapabilityReport {
  hasWebGPU: boolean;
  hasFp16: boolean;
  maxBufferMB: number;
  adapterDescription: string;
  isMobile: boolean;
  isSafari: boolean;
  deviceMemoryGB: number | null;
  crossOriginIsolated: boolean;
  wasmSimd: boolean;
  storageQuotaMB: number | null;
  storageUsageMB: number | null;
  canRunAnyLocalModel: boolean;
  recommendedModelId: string | null;
  compatibleModelIds: string[];
  unsupportedReason: string | null;
}

export interface GreoProgressInfo {
  phase: "downloading" | "initializing" | "cached" | "idle";
  progress: number; // 0..1
  text: string;
  cached?: boolean;
  downloadedMB?: number;
  totalMB?: number;
}

export interface GreoMessageMetrics {
  modelId: string;
  engine: GreoRuntimeBackend | "portfolio-local-rag";
  ttftMs?: number;
  totalMs?: number;
  tokensPerSec?: number;
  generatedTokens?: number;
}

export interface GreoChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
  status?: "streaming" | "complete" | "stopped" | "error";
  metrics?: GreoMessageMetrics;
}

export interface GreoConversation {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  rollingSummary?: string;
  messages: GreoChatMessage[];
}
