/**
 * Evaluates WebGPU adapter, FP16 support, GPU buffer limits, device RAM,
 * WASM SIMD capabilities, and browser storage quota to select safe local models.
 */

import type { DeviceCapabilityReport, GreoModelSpec } from "./greoTypes";
import { GREO_MODEL_CATALOG } from "./modelCatalog";

interface GPUAdapterLike {
  features?: { has: (feature: string) => boolean };
  limits?: { maxBufferSize?: number; maxStorageBufferBindingSize?: number };
  info?: { vendor?: string; architecture?: string; description?: string };
  requestAdapterInfo?: () => Promise<{ vendor?: string; architecture?: string; description?: string }>;
}

interface GPUNavigatorLike {
  gpu?: {
    requestAdapter: (opts?: { powerPreference?: string }) => Promise<GPUAdapterLike | null>;
  };
  deviceMemory?: number;
}

function detectIsMobile(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  const coarse =
    typeof window !== "undefined" &&
    window.matchMedia?.("(pointer: coarse)").matches;
  return /iPhone|iPad|iPod|Android|Mobile/i.test(ua) || (coarse && navigator.maxTouchPoints > 1);
}

function detectIsSafari(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  return /Safari/i.test(ua) && !/Chrome|Chromium|Edg|CriOS|FxiOS/i.test(ua);
}

function checkWasmSimdSupport(): boolean {
  try {
    // Minimal valid WASM module containing v128.const opcode to verify SIMD support
    const bytes = new Uint8Array([
      0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
      0x01, 0x05, 0x01, 0x60, 0x00, 0x01, 0x7b, 0x03,
      0x02, 0x01, 0x00, 0x0a, 0x16, 0x01, 0x14, 0x00,
      0xfd, 0x0c, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0x0b,
    ]);
    return typeof WebAssembly !== "undefined" && WebAssembly.validate(bytes);
  } catch {
    return false;
  }
}

export async function inspectDeviceCapabilities(): Promise<DeviceCapabilityReport> {
  const nav = (typeof navigator !== "undefined" ? navigator : {}) as GPUNavigatorLike;
  const isMobile = detectIsMobile();
  const isSafari = detectIsSafari();
  const deviceMemoryGB = typeof nav.deviceMemory === "number" ? nav.deviceMemory : null;
  const wasmSimd = checkWasmSimdSupport();
  const crossOriginIsolated =
    typeof window !== "undefined" ? Boolean(window.crossOriginIsolated) : false;

  let hasWebGPU = false;
  let hasFp16 = false;
  let maxBufferMB = 0;
  let adapterDescription = "No WebGPU adapter";

  if (nav.gpu && typeof nav.gpu.requestAdapter === "function") {
    try {
      const adapter = await nav.gpu.requestAdapter({
        powerPreference: isMobile ? "low-power" : "high-performance",
      });
      if (adapter) {
        hasWebGPU = true;
        hasFp16 = Boolean(adapter.features?.has("shader-f16"));
        const rawMax = Number(
          adapter.limits?.maxStorageBufferBindingSize ||
            adapter.limits?.maxBufferSize ||
            0,
        );
        maxBufferMB = rawMax > 0 ? Math.round(rawMax / (1024 * 1024)) : 128;

        const info =
          adapter.info ||
          (typeof adapter.requestAdapterInfo === "function"
            ? await adapter.requestAdapterInfo().catch(() => null)
            : null);
        if (info) {
          adapterDescription =
            [info.vendor, info.architecture, info.description]
              .filter(Boolean)
              .join(" ")
              .trim() || "WebGPU Hardware Adapter";
        } else {
          adapterDescription = hasFp16 ? "WebGPU (FP16 enabled)" : "WebGPU (FP32)";
        }
      }
    } catch {
      hasWebGPU = false;
    }
  }

  let storageQuotaMB: number | null = null;
  let storageUsageMB: number | null = null;
  if (typeof navigator !== "undefined" && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      if (typeof est.quota === "number") {
        storageQuotaMB = Math.round(est.quota / (1024 * 1024));
      }
      if (typeof est.usage === "number") {
        storageUsageMB = Math.round(est.usage / (1024 * 1024));
      }
    } catch {
      // Storage estimate optional
    }
  }

  const compatibleModelIds = evaluateCompatibleModels({
    hasWebGPU,
    hasFp16,
    maxBufferMB,
    isMobile,
    deviceMemoryGB,
    wasmSimd,
    storageQuotaMB,
    storageUsageMB,
  });

  // Automatically pick the highest-quality ("best") model that safely fits this device
  let recommendedModelId: string | null = null;
  if (compatibleModelIds.length > 0) {
    const preferenceOrder = isMobile
      ? ["qwen2.5-0.5b-webgpu", "qwen2.5-0.5b-webgpu-fp32"]
      : [
          "qwen3-1.7b-webgpu",
          "qwen3-1.7b-webgpu-fp32",
          "qwen2.5-1.5b-webgpu",
          "qwen2.5-1.5b-webgpu-fp32",
          "qwen3-0.6b-webgpu",
          "qwen3-0.6b-webgpu-fp32",
          "qwen2.5-0.5b-webgpu",
          "qwen2.5-0.5b-webgpu-fp32",
          "qwen2.5-0.5b-wasm",
        ];
    recommendedModelId =
      preferenceOrder.find((id) => compatibleModelIds.includes(id)) ||
      compatibleModelIds[0];
  }

  let unsupportedReason: string | null = null;
  if (!compatibleModelIds.length) {
    if (isMobile && !hasWebGPU) {
      unsupportedReason =
        "This mobile browser does not expose WebGPU, and CPU/WASM local LLMs (~786 MB) exceed safe mobile tab memory.";
    } else if (isMobile && deviceMemoryGB !== null && deviceMemoryGB < 4) {
      unsupportedReason = `Detected ${deviceMemoryGB} GB device memory, which is below the 4 GB minimum needed to safely run local quantized LLM weights without crashing the tab.`;
    } else if (storageQuotaMB !== null && storageQuotaMB - (storageUsageMB || 0) < 420) {
      unsupportedReason = "Insufficient free browser storage quota (~420 MB minimum needed for smallest cached model).";
    } else {
      unsupportedReason =
        "Neither WebGPU nor compatible WASM SIMD memory headroom is available for local LLM execution on this browser.";
    }
  }

  return {
    hasWebGPU,
    hasFp16,
    maxBufferMB,
    adapterDescription,
    isMobile,
    isSafari,
    deviceMemoryGB,
    crossOriginIsolated,
    wasmSimd,
    storageQuotaMB,
    storageUsageMB,
    canRunAnyLocalModel: compatibleModelIds.length > 0,
    recommendedModelId,
    compatibleModelIds,
    unsupportedReason,
  };
}

export function evaluateCompatibleModels(env: {
  hasWebGPU: boolean;
  hasFp16: boolean;
  maxBufferMB: number;
  isMobile: boolean;
  deviceMemoryGB: number | null;
  wasmSimd: boolean;
  storageQuotaMB: number | null;
  storageUsageMB: number | null;
}): string[] {
  const freeStorageMB =
    env.storageQuotaMB !== null
      ? Math.max(0, env.storageQuotaMB - (env.storageUsageMB || 0))
      : null;

  const list: string[] = [];

  for (const model of GREO_MODEL_CATALOG as readonly GreoModelSpec[]) {
    // Respect storage quota if reported cleanly
    if (freeStorageMB !== null && freeStorageMB < model.approxDownloadMB + 60) {
      continue;
    }

    if (model.requiresWebGPU) {
      if (!env.hasWebGPU) continue;
      if (model.requiresFp16 && !env.hasFp16) continue;
      if (!model.requiresFp16 && env.hasFp16 && model.family === "Qwen2.5") {
        // Hide redundant FP32 variant when FP16 is natively supported
        continue;
      }
      if (!model.requiresFp16 && env.hasFp16 && model.family === "Qwen3") {
        continue;
      }
      if (env.maxBufferMB < model.minBufferMB) continue;

      // Mobile tab safety guard: block >0.5B models on mobile browsers
      if (env.isMobile && model.params !== "0.5B") continue;

      if (env.deviceMemoryGB !== null && env.deviceMemoryGB < model.minDeviceMemoryGB) {
        continue;
      }

      // When Safari/Firefox hides navigator.deviceMemory on mobile, allow <=0.5B only
      list.push(model.id);
    } else {
      // WASM CPU fallback: require SIMD, safe non-mobile tab heap >= 4 GB
      if (env.isMobile) continue;
      if (!env.wasmSimd) continue;
      if (env.deviceMemoryGB !== null && env.deviceMemoryGB < model.minDeviceMemoryGB) {
        continue;
      }
      list.push(model.id);
    }
  }

  return list;
}
