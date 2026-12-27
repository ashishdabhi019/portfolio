/**
 * Automated Node verification suite for Greo capability detection,
 * persona sanitization, bounded context window, and English portfolio retrieval.
 */
import assert from "node:assert/strict";
import { GREO_SYSTEM_PROMPT, stripReasoningTags } from "./greoPersona.ts";
import {
  GREO_CHAT_SESSION_TIMEOUT_MS,
  buildBoundedModelMessages,
  deriveConversationTitle,
  isChatSessionExpired,
  loadConversations,
  saveConversations,
} from "./conversationStore.ts";
import {
  detectUserLanguage,
  formatOfflinePortfolioAnswer,
  retrievePortfolioSnippets,
  shouldInjectPortfolioContext,
} from "./portfolioContext.ts";
import { GREO_VOICE_OPTIONS, markdownToReadableText } from "./speechService.ts";
import { cleanDictationTranscript, selectPreferredWhisperModel } from "./voiceInputService.ts";
import { evaluateCompatibleModels, inspectDeviceCapabilities } from "./deviceCapabilities.ts";

// 1. Central persona rules check
assert.match(GREO_SYSTEM_PROMPT, /ashishdabhi\.in/);
assert.match(GREO_SYSTEM_PROMPT, /Ashish Dabhi created, built, and owns Greo/);
assert.match(GREO_SYSTEM_PROMPT, /Never invent/i);

// 2. Qwen3 <think> stripping (complete and unclosed streaming blocks)
assert.equal(stripReasoningTags("<think>internal thought</think>\nFinal clean answer."), "Final clean answer.");
assert.equal(stripReasoningTags("Hello <think>partial reasoning still streaming"), "Hello");

// 3. Retrieval, English phonetic aliases, and language checks
assert.equal(detectUserLanguage("How does Lumina AI work?"), "en");
assert.equal(shouldInjectPortfolioContext("Tell me about CodeLens AI"), true);
assert.equal(shouldInjectPortfolioContext("What is his academic background?"), true);
assert.equal(shouldInjectPortfolioContext("I want to know about Asis Davi's projects"), true);
assert.equal(shouldInjectPortfolioContext("who make you"), true);
assert.equal(shouldInjectPortfolioContext("Who built you?"), true);
assert.equal(shouldInjectPortfolioContext("Explain binary search trees"), false);

const creatorDocs = retrievePortfolioSnippets("who make you", 3);
assert.equal(creatorDocs[0].id, "greo-creator-identity");
assert.ok(creatorDocs[0].text.includes("Ashish Dabhi"));

const creatorTurn = buildBoundedModelMessages({
  history: [],
  newUserPrompt: "who make you",
  maxContextTokens: 1536,
});
assert.equal(creatorTurn.isPortfolioGrounded, true);
assert.ok(creatorTurn.messages[0].content.includes("Ashish Dabhi"));
assert.ok(formatOfflinePortfolioAnswer("who make you").includes("Ashish Dabhi"));

const creatorProjectsTurn = buildBoundedModelMessages({
  history: [{ id: "u0", role: "user", content: "who make you", createdAt: 1, status: "complete" }],
  newUserPrompt: "what projects did he build?",
  maxContextTokens: 2048,
});
assert.equal(creatorProjectsTurn.isPortfolioGrounded, true);
assert.ok(creatorProjectsTurn.messages[0].content.includes("Lumina AI"));
assert.ok(
  creatorTurn.messages[0].content.length < 2800 &&
    creatorTurn.messages[0].content.length < creatorProjectsTurn.messages[0].content.length,
  "Focused creator query must stay compact relative to full portfolio facts",
);

const codelens = retrievePortfolioSnippets("What did Ashish do on CodeLens AI?", 3);
assert.ok(codelens.some((d) => d.text.includes("10 to 0")));

const opticid = retrievePortfolioSnippets("Tell me about OpticID cross camera tracking and annotation studio", 3);
assert.equal(shouldInjectPortfolioContext("Tell me about OpticID cross_camera_tracking"), true);
assert.ok(opticid.some((d) => d.text.includes("95.33%")));

const edu = retrievePortfolioSnippets("What about his education and college?", 3);
assert.ok(edu.some((d) => d.text.includes("L.J. Institute of Engineering and Technology College")));

const typoEdu = retrievePortfolioSnippets("hi tell me who is ashish and tell me his eduycation", 4);
assert.ok(typoEdu.some((d) => d.text.includes("L.J. Institute of Engineering and Technology College")));

const groundedEduTurn = buildBoundedModelMessages({
  history: [
    {
      id: "u1",
      role: "user",
      content: "Tell me about Lumina AI and FastAPI",
      createdAt: 1,
      status: "complete",
    },
    {
      id: "a1",
      role: "assistant",
      content: "Lumina AI is an offline RAG chatbot built with Python, FastAPI, FAISS, and NVIDIA Jetson.",
      createdAt: 2,
      status: "complete",
    },
  ],
  newUserPrompt: "What about his academic background?",
  maxContextTokens: 2560,
});
assert.equal(groundedEduTurn.isPortfolioGrounded, true);
assert.ok(groundedEduTurn.messages[0].content.includes("L.J. Institute of Engineering and Technology College"));
assert.ok(groundedEduTurn.messages[0].content.includes("Computer Science and Design"));

const ungroundedTurn = buildBoundedModelMessages({
  history: [],
  newUserPrompt: "Explain binary search trees",
  maxContextTokens: 2560,
});
assert.equal(ungroundedTurn.isPortfolioGrounded, false);

// Refresh starts clean (no persisted conversations across reloads) & 15-min TTL expiry check
assert.deepEqual(loadConversations(), []);
saveConversations([{ id: "c1", title: "Temp", createdAt: 1, updatedAt: 1, messages: [] }]);
assert.equal(loadConversations().length, 1);
const nowMs = 1_700_000_000_000;
assert.equal(isChatSessionExpired(nowMs - (GREO_CHAT_SESSION_TIMEOUT_MS - 1000), nowMs), false);
assert.equal(isChatSessionExpired(nowMs - GREO_CHAT_SESSION_TIMEOUT_MS, nowMs), true);

const drytis = retrievePortfolioSnippets("Where does Ashish work now?", 3);
assert.ok(drytis.some((d) => d.text.includes("Drytis.ai")));

assert.ok(formatOfflinePortfolioAnswer("Contact email").includes("ashishdabhi2003@gmail.com"));

// 4. Rolling context memory & bounded window
const longHistory = Array.from({ length: 14 }, (_, idx) => ({
  id: `m_${idx}`,
  role: (idx % 2 === 0 ? "user" : "assistant") as "user" | "assistant",
  content: `Turn ${idx}: discussing Lumina AI RAG retrieval latency and FAISS vector indexing pipeline detail ${"x".repeat(160)}`,
  createdAt: idx * 1000,
  status: "complete" as const,
}));

const bounded = buildBoundedModelMessages({
  history: longHistory,
  newUserPrompt: "Can you explain the second option again?",
  maxContextTokens: 1500,
});
assert.ok(bounded.messages.length < longHistory.length + 2, "Must drop oldest turns beyond budget");
assert.ok(bounded.updatedSummary.length > 0, "Must synthesize rolling summary for dropped turns");
assert.match(bounded.messages[0].content, /<earlier_conversation_summary>/);
assert.equal(bounded.messages[bounded.messages.length - 1].content, "Can you explain the second option again?");

// 5. Markdown cleanup & human pronunciation normalization for Copy & Voice
const mdSample = "## Heading\nUse **RAG** with [Ashish](https://ashishdabhi.in).\n```ts\nconst x = 1;\n```";
assert.equal(markdownToReadableText(mdSample, false), "Heading\nUse RAG with Ashish.\nconst x = 1;");
const speechOut = markdownToReadableText(mdSample, true);
assert.ok(speechOut.includes("Heading, Use Rag with Aashish."), "Should merge heading smoothly with comma and normalize RAG -> Rag and Ashish -> Aashish");
assert.ok(!speechOut.includes(":"), "Should eliminate heavy colon stops in speech output");
assert.ok(speechOut.includes("Code example omitted."));

const nameSpeech = markdownToReadableText("Ashish Dabhi at ashishdabhi.in (આશિષ ડાભી)", true);
assert.ok(nameSpeech.includes("Aashish Daabee at Aashish Daabee.in"));
assert.ok((nameSpeech.match(/Aashish Daabee/g) || []).length === 3);

const projectSpeech = markdownToReadableText(
  "Ashish Dabhi's education includes:\n\n1. Luma AI (2026): A voice and chat agent (98.4% accuracy, 2021 - 2025).\n2. Tracking : Live crate status monitor.",
  true,
);
assert.ok(projectSpeech.startsWith("Aashish Daabee's education includes,"), "Should keep possessive cleanly on phonetic Dabhi respelling");
assert.ok(!projectSpeech.includes(":"), "Heading and project titles must not retain colons that cause pauses");
assert.ok(projectSpeech.includes("includes, 1, Luma AI, 2026, A voice and chat agent"));
assert.ok(projectSpeech.includes("2, Tracking, Live crate status monitor."));
assert.ok(projectSpeech.includes("98.4 percent") && projectSpeech.includes("2021 to 2025"));

const ragListSpeech = markdownToReadableText("1. Rag:\n2. traking : monitors edge pipeline", true);
assert.ok(ragListSpeech.includes("1, Rag,") && ragListSpeech.includes("2, traking, monitors edge pipeline"));

assert.equal(GREO_VOICE_OPTIONS.filter((v) => v.role === "Woman").length, 1);
assert.equal(GREO_VOICE_OPTIONS.filter((v) => v.role === "Man").length, 1);
assert.deepEqual(
  GREO_VOICE_OPTIONS.map((v) => v.id),
  ["af_heart", "am_fenrir"],
);

// 5b. Whisper English-only model selection & phonetic proper-noun correction
assert.equal(
  cleanDictationTranscript("  tell me about asish dabi and grio with lamina ai  [BLANK_AUDIO] "),
  "tell me about Ashish Dabhi and Greo with Lumina AI",
);
assert.equal(
  cleanDictationTranscript("Hello, my name is Asis and I want to know about Asis Davi's projects."),
  "Hello, my name is Ashish and I want to know about Ashish Dabhi's projects.",
);
assert.ok(selectPreferredWhisperModel().endsWith(".en"));

// 6. Conversation title & capability matrix across simulated hardware profiles
assert.equal(deriveConversationTitle("  Explain   RAG architecture briefly  "), "Explain RAG architecture briefly");
const nodeCaps = await inspectDeviceCapabilities();
assert.equal(nodeCaps.hasWebGPU, false);
assert.equal(nodeCaps.canRunAnyLocalModel, true, "Desktop CPU without GPU should permit WASM SIMD fallback");
assert.equal(nodeCaps.recommendedModelId, "qwen2.5-0.5b-wasm");

// Desktop WebGPU FP16 8GB RAM -> supports all WebGPU tiers + WASM fallback
const desktopFp16 = evaluateCompatibleModels({
  hasWebGPU: true,
  hasFp16: true,
  maxBufferMB: 512,
  isMobile: false,
  deviceMemoryGB: 8,
  wasmSimd: true,
  storageQuotaMB: 10000,
  storageUsageMB: 100,
});
assert.deepEqual(desktopFp16, [
  "qwen2.5-0.5b-webgpu",
  "qwen3-0.6b-webgpu",
  "qwen2.5-1.5b-webgpu",
  "qwen3-1.7b-webgpu",
  "qwen2.5-0.5b-wasm",
]);

// Desktop WebGPU without FP16 -> picks FP32 MLC variants safely
const desktopFp32 = evaluateCompatibleModels({
  hasWebGPU: true,
  hasFp16: false,
  maxBufferMB: 256,
  isMobile: false,
  deviceMemoryGB: 8,
  wasmSimd: true,
  storageQuotaMB: 10000,
  storageUsageMB: 0,
});
assert.ok(desktopFp32.includes("qwen2.5-0.5b-webgpu-fp32"));
assert.ok(desktopFp32.includes("qwen3-0.6b-webgpu-fp32"));
assert.ok(!desktopFp32.includes("qwen3-0.6b-webgpu"));

// Mobile WebGPU -> strictly capped to 0.5B (blocks 0.6B/1.5B/1.7B/WASM)
const mobileWebGpu = evaluateCompatibleModels({
  hasWebGPU: true,
  hasFp16: true,
  maxBufferMB: 256,
  isMobile: true,
  deviceMemoryGB: 4,
  wasmSimd: true,
  storageQuotaMB: 5000,
  storageUsageMB: 0,
});
assert.deepEqual(mobileWebGpu, ["qwen2.5-0.5b-webgpu"]);

// Low-memory mobile without WebGPU -> safely empty (never crashes tab)
const lowMemMobile = evaluateCompatibleModels({
  hasWebGPU: false,
  hasFp16: false,
  maxBufferMB: 0,
  isMobile: true,
  deviceMemoryGB: 2,
  wasmSimd: true,
  storageQuotaMB: 5000,
  storageUsageMB: 0,
});
assert.deepEqual(lowMemMobile, []);

// Storage quota exhausted -> safely blocks downloads exceeding free quota
const lowStorage = evaluateCompatibleModels({
  hasWebGPU: true,
  hasFp16: true,
  maxBufferMB: 512,
  isMobile: false,
  deviceMemoryGB: 8,
  wasmSimd: true,
  storageQuotaMB: 500,
  storageUsageMB: 250,
});
assert.deepEqual(lowStorage, []);

console.log("ALL_GREO_CORE_UNIT_TESTS_PASSED");
