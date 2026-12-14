/**
 * Local-only conversation storage, rolling summarization, and bounded context window builder.
 * Zero external servers — all conversations remain in the visitor's browser localStorage.
 */

import type { GreoChatMessage, GreoConversation } from "./greoTypes";
import { GREO_SYSTEM_PROMPT, LANGUAGE_GUIDANCE_SNIPPET } from "./greoPersona";
import {
  buildCreatorIdentityFactsBlock,
  buildVerifiedCoreFactsBlock,
  isFocusedCreatorQuery,
  retrievePortfolioSnippets,
  shouldInjectPortfolioContext,
} from "./portfolioContext";

export const GREO_CHAT_SESSION_TIMEOUT_MS = 15 * 60 * 1000;

const LEGACY_STORAGE_KEYS = [
  "greo_conversations_v1",
  "greo_conversations_v2",
  "greo_conversations_v3",
  "greo_active_conversation_v1",
  "greo_active_conversation_v2",
  "greo_active_conversation_v3",
];
const STORAGE_SELECTED_MODEL_KEY = "greo_selected_model_v2";

let inMemoryConversations: GreoConversation[] = [];
let inMemoryActiveId: string | null = null;

/** Remove any legacy persisted conversations so page refresh always starts fresh */
function clearPersistedConversations(): void {
  inMemoryConversations = [];
  inMemoryActiveId = null;
  for (const key of LEGACY_STORAGE_KEYS) {
    try {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    } catch {
      // Ignore storage access errors
    }
  }
}

clearPersistedConversations();

export function createId(prefix = "id"): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID().slice(0, 12)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function loadConversations(): GreoConversation[] {
  return inMemoryConversations;
}

export function saveConversations(conversations: GreoConversation[]): void {
  inMemoryConversations = conversations;
}

export function isChatSessionExpired(lastActivityAt: number, now = Date.now()): boolean {
  return now - lastActivityAt >= GREO_CHAT_SESSION_TIMEOUT_MS;
}

export function loadActiveConversationId(): string | null {
  return inMemoryActiveId;
}

export function saveActiveConversationId(id: string | null): void {
  inMemoryActiveId = id;
}

export function loadSavedModelId(): string | null {
  try {
    return localStorage.getItem(STORAGE_SELECTED_MODEL_KEY);
  } catch {
    return null;
  }
}

export function saveSelectedModelId(modelId: string | null): void {
  try {
    if (modelId) localStorage.setItem(STORAGE_SELECTED_MODEL_KEY, modelId);
    else localStorage.removeItem(STORAGE_SELECTED_MODEL_KEY);
  } catch {
    // Ignore
  }
}

export function createNewConversation(): GreoConversation {
  const now = Date.now();
  return {
    id: createId("conv"),
    title: "New chat",
    createdAt: now,
    updatedAt: now,
    messages: [],
  };
}

export function deriveConversationTitle(firstPrompt: string): string {
  const clean = firstPrompt.replace(/\s+/g, " ").trim();
  if (!clean) return "New chat";
  return clean.length > 44 ? `${clean.slice(0, 41)}...` : clean;
}

/** Rough token estimate (~3.6 chars/token across English/Indic mix) */
function estimateTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 3.6));
}

function summarizeDroppedMessages(dropped: GreoChatMessage[]): string {
  if (!dropped.length) return "";
  const pairs: string[] = [];
  for (const msg of dropped) {
    if (msg.status === "error") continue;
    const excerpt = msg.content.replace(/\s+/g, " ").trim().slice(0, 120);
    pairs.push(`${msg.role === "user" ? "User" : "Greo"}: ${excerpt}`);
  }
  if (!pairs.length) return "";
  // Keep compact summary under ~550 chars so small context models stay sharp
  const joined = pairs.slice(-6).join(" | ");
  return joined.length > 550 ? `${joined.slice(0, 547)}...` : joined;
}

export interface ChatPromptMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

/**
 * Construct bounded prompt messages with centralized Greo persona,
 * on-device portfolio retrieval when relevant, rolling older-turn summary,
 * and recent verbatim follow-up turns.
 */
export function buildBoundedModelMessages(params: {
  history: GreoChatMessage[];
  newUserPrompt: string;
  maxContextTokens: number;
  existingRollingSummary?: string;
}): {
  messages: ChatPromptMessage[];
  updatedSummary: string;
  isPortfolioGrounded: boolean;
} {
  const { history, newUserPrompt, maxContextTokens, existingRollingSummary } = params;

  let systemContent = `${GREO_SYSTEM_PROMPT}\n\n${LANGUAGE_GUIDANCE_SNIPPET}`;

  const priorDiscussedPortfolio = history
    .slice(-4)
    .some((m) => shouldInjectPortfolioContext(m.content));
  const isPortfolioGrounded =
    shouldInjectPortfolioContext(newUserPrompt) || priorDiscussedPortfolio;

  if (isPortfolioGrounded) {
    if (isFocusedCreatorQuery(newUserPrompt)) {
      systemContent += `\n\n<verified_portfolio_facts>\n${buildCreatorIdentityFactsBlock()}\n</verified_portfolio_facts>`;
    } else {
      // Score snippet retrieval solely on the latest user messages (never diluted by long assistant replies)
      const userCue = [
        newUserPrompt,
        ...history
          .filter((m) => m.role === "user")
          .slice(-1)
          .map((m) => m.content),
      ].join(" ");
      const snippets = retrievePortfolioSnippets(userCue, maxContextTokens > 2048 ? 4 : 3);
      const detailsText = snippets.map((s) => `[${s.title}]: ${s.text}`).join("\n");
      systemContent += `\n\n<verified_portfolio_facts>\n${buildVerifiedCoreFactsBlock()}\n\nDetailed Matches:\n${detailsText}\n</verified_portfolio_facts>`;
    }
  }

  // Reserve ~360 tokens for assistant output + safety margin
  const inputTokenBudget = Math.max(700, maxContextTokens - 380);
  const systemTokens = estimateTokens(systemContent);
  const newUserTokens = estimateTokens(newUserPrompt);
  let remainingBudget = Math.max(250, inputTokenBudget - systemTokens - newUserTokens);

  const validHistory = history.filter((m) => m.content.trim() && m.status !== "error");
  const keptReversed: GreoChatMessage[] = [];
  let droppedCount = 0;

  // Walk backwards keeping most recent conversational pairs intact within budget
  for (let i = validHistory.length - 1; i >= 0; i--) {
    const msg = validHistory[i];
    const cost = estimateTokens(msg.content) + 6;
    if (keptReversed.length < 10 && remainingBudget - cost >= 0) {
      keptReversed.push(msg);
      remainingBudget -= cost;
    } else {
      droppedCount = i + 1;
      break;
    }
  }

  const droppedMessages = droppedCount > 0 ? validHistory.slice(0, droppedCount) : [];
  const droppedSummary = summarizeDroppedMessages(droppedMessages);
  const mergedSummary = droppedSummary
    ? existingRollingSummary
      ? `${existingRollingSummary} | ${droppedSummary}`.slice(-600)
      : droppedSummary
    : existingRollingSummary || "";

  if (mergedSummary) {
    systemContent += `\n\n<earlier_conversation_summary>\n${mergedSummary}\n</earlier_conversation_summary>`;
  }

  const recentMessages: ChatPromptMessage[] = keptReversed
    .reverse()
    .map((m) => ({ role: m.role, content: m.content }));

  return {
    messages: [
      { role: "system", content: systemContent },
      ...recentMessages,
      { role: "user", content: newUserPrompt },
    ],
    updatedSummary: mergedSummary,
    isPortfolioGrounded,
  };
}
