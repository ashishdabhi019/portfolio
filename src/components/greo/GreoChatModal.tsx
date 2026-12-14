import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import { FiArrowUpRight } from "react-icons/fi";
import { ArrowUp, Check, ChevronDown, Mic, Square } from "lucide-react";
import { ThinkingOrb, type OrbState } from "thinking-orbs";
import { greoHeroOrbFrame } from "./greoHeroOrb";
import logoWhite from "../../assets/logo_white.png";
import logoBlack from "../../assets/logo_black.png";
import {
  GREO_CHAT_SESSION_TIMEOUT_MS,
  buildBoundedModelMessages,
  createId,
  createNewConversation,
  isChatSessionExpired,
  loadActiveConversationId,
  loadConversations,
  saveActiveConversationId,
  saveConversations,
} from "../../services/greo/conversationStore";
import {
  greoEngine,
  type EngineSnapshot,
} from "../../services/greo/greoEngineManager";
import { GREO_SUGGESTED_PROMPTS } from "../../services/greo/greoPersona";
import { getModelSpec } from "../../services/greo/modelCatalog";
import { formatOfflinePortfolioAnswer } from "../../services/greo/portfolioContext";
import {
  GREO_VOICE_OPTIONS,
  greoSpeech,
  type SpeechSnapshot,
} from "../../services/greo/speechService";
import {
  greoVoiceInput,
  type MicSnapshot,
} from "../../services/greo/voiceInputService";
import type {
  GreoChatMessage,
  GreoConversation,
} from "../../services/greo/greoTypes";
import { GreoDictationBar } from "./GreoDictationBar";
import { GreoMarkdown } from "./GreoMarkdown";
import { GreoMessageActions } from "./GreoMessageActions";
import "./GreoChat.css";

interface GreoChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

let cachedMeasureCtx: CanvasRenderingContext2D | null = null;
function measureTextPx(text: string, font: string): number {
  if (typeof document === "undefined") return text.length * 8.5;
  if (!cachedMeasureCtx) {
    cachedMeasureCtx = document.createElement("canvas").getContext("2d");
  }
  if (!cachedMeasureCtx) return text.length * 8.5;
  cachedMeasureCtx.font = font;
  return cachedMeasureCtx.measureText(text).width;
}

function resolveAccentHex(): string {
  if (typeof document === "undefined") return "#F97316";
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--accentColor")
    .trim();
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw) || /^rgba?\(/i.test(raw)
    ? raw
    : "#F97316";
}

export default function GreoChatModal({ isOpen, onClose }: GreoChatModalProps) {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  const [engineSnap, setEngineSnap] = useState<EngineSnapshot>(() =>
    greoEngine.getSnapshot(),
  );
  const [speechSnap, setSpeechSnap] = useState<SpeechSnapshot>(() =>
    greoSpeech.getSnapshot(),
  );
  const [micSnap, setMicSnap] = useState<MicSnapshot>(() =>
    greoVoiceInput.getSnapshot(),
  );

  const [conversations, setConversations] = useState<GreoConversation[]>(() => {
    const existing = loadConversations();
    return existing.length ? existing : [createNewConversation()];
  });
  const [activeId, setActiveId] = useState<string>(() => {
    const saved = loadActiveConversationId();
    const existing = loadConversations();
    if (saved && existing.some((c) => c.id === saved)) return saved;
    return existing[0]?.id || "";
  });

  const [input, setInput] = useState("");
  const [isMultiline, setIsMultiline] = useState(false);
  const [quickPortfolioMode, setQuickPortfolioMode] = useState(false);
  const [accentHex, setAccentHex] = useState<string>(() => resolveAccentHex());
  const [voiceMenuOpen, setVoiceMenuOpen] = useState(false);
  const [viewportMetrics, setViewportMetrics] = useState<{
    height: number;
    offsetTop: number;
  } | null>(null);

  const autoStartedRef = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const composerAnchorRef = useRef<HTMLDivElement>(null);
  const speechBaseRef = useRef("");
  const lastActivityAtRef = useRef<number>(Date.now());
  const shouldAutoFollowRef = useRef(true);
  const narrowWidthPxRef = useRef(210);

  const activeConversation = useMemo(() => {
    return conversations.find((c) => c.id === activeId) || conversations[0];
  }, [conversations, activeId]);

  useEffect(() => {
    if (!activeId && conversations[0]) {
      setActiveId(conversations[0].id);
    }
  }, [activeId, conversations]);

  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  useEffect(() => {
    if (activeConversation?.id) {
      saveActiveConversationId(activeConversation.id);
    }
  }, [activeConversation?.id]);

  useEffect(() => {
    const syncAccent = (event?: Event) => {
      const detail = (event as CustomEvent<string> | undefined)?.detail;
      if (detail && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(detail)) {
        setAccentHex(detail);
        return;
      }
      setAccentHex(resolveAccentHex());
    };
    syncAccent();
    window.addEventListener("accentColorChange", syncAccent);
    return () => window.removeEventListener("accentColorChange", syncAccent);
  }, [isOpen]);

  useEffect(() => {
    const unsubEngine = greoEngine.subscribe(setEngineSnap);
    const unsubSpeech = greoSpeech.subscribe(setSpeechSnap);
    const unsubMic = greoVoiceInput.subscribe(setMicSnap);
    return () => {
      unsubEngine();
      unsubSpeech();
      unsubMic();
    };
  }, []);

  const resetSessionIfExpired = useCallback(() => {
    if (!isChatSessionExpired(lastActivityAtRef.current)) return false;
    if (greoEngine.getSnapshot().state === "generating") {
      greoEngine.stopGeneration();
    }
    greoSpeech.stop();
    greoVoiceInput.cancel();
    speechBaseRef.current = "";
    setInput("");
    setVoiceMenuOpen(false);
    const fresh = createNewConversation();
    setConversations([fresh]);
    setActiveId(fresh.id);
    lastActivityAtRef.current = Date.now();
    return true;
  }, []);

  // Automatically detect hardware & prepare the best compatible local model ONLY when Greo opens
  useEffect(() => {
    if (!isOpen) {
      greoSpeech.stop();
      greoVoiceInput.cancel();
      return;
    }

    resetSessionIfExpired();

    let cancelled = false;
    void greoEngine.detectEnvironment().then((caps) => {
      if (cancelled || !caps.canRunAnyLocalModel) return;
      const snap = greoEngine.getSnapshot();
      if (!autoStartedRef.current && snap.state === "idle") {
        autoStartedRef.current = true;
        void initializeWithAutomaticFallback(
          caps.recommendedModelId,
          caps.compatibleModelIds,
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen, resetSessionIfExpired]);

  // Modal reveal transition matching original gm-card timing
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setIsVisible(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    setIsVisible(false);
    const t = window.setTimeout(() => setIsRendered(false), 820);
    return () => clearTimeout(t);
  }, [isOpen]);

  // Lock background portfolio scroll & Lenis cleanly while open
  useEffect(() => {
    type LenisWindow = Window & {
      __lenisInstance?: { stop?: () => void; start?: () => void };
      lenis?: { stop?: () => void; start?: () => void };
    };
    const getLenis = () => {
      const win = window as LenisWindow;
      return win.__lenisInstance || win.lenis;
    };

    let timer: number | undefined;
    const lenis = getLenis();
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (lenis && typeof lenis.stop === "function") lenis.stop();
    } else {
      timer = window.setTimeout(() => {
        document.body.style.overflow = "";
        document.body.style.overflowY = "";
        const curr = getLenis();
        if (curr && typeof curr.start === "function") curr.start();
      }, 500);
    }
    return () => {
      if (timer) clearTimeout(timer);
      document.body.style.overflow = "";
      document.body.style.overflowY = "";
      const curr = getLenis();
      if (curr && typeof curr.start === "function") curr.start();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setVoiceMenuOpen(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (voiceMenuOpen) {
          setVoiceMenuOpen(false);
          return;
        }
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, voiceMenuOpen]);

  useEffect(() => {
    if (!voiceMenuOpen) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        composerAnchorRef.current &&
        !composerAnchorRef.current.contains(e.target as Node)
      ) {
        setVoiceMenuOpen(false);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [voiceMenuOpen]);

  // Mobile soft-keyboard adjustment via visualViewport
  useEffect(() => {
    if (!isOpen || typeof window === "undefined" || !window.visualViewport) {
      setViewportMetrics(null);
      return;
    }
    const vv = window.visualViewport;
    const syncViewport = () => {
      if (window.innerWidth <= 834) {
        setViewportMetrics({
          height: Math.round(vv.height),
          offsetTop: Math.max(0, Math.round(vv.offsetTop)),
        });
        const threadEl = threadRef.current;
        if (threadEl && shouldAutoFollowRef.current) {
          requestAnimationFrame(() => {
            threadEl.scrollTo({
              top: threadEl.scrollHeight,
              behavior: "smooth",
            });
          });
        }
      } else {
        setViewportMetrics(null);
      }
    };
    syncViewport();
    vv.addEventListener("resize", syncViewport);
    vv.addEventListener("scroll", syncViewport);
    return () => {
      vv.removeEventListener("resize", syncViewport);
      vv.removeEventListener("scroll", syncViewport);
    };
  }, [isOpen]);

  const messageCount = activeConversation?.messages.length ?? 0;
  const lastMessageContent =
    messageCount > 0
      ? activeConversation?.messages[messageCount - 1]?.content
      : "";
  const lastMessageStatus =
    messageCount > 0
      ? activeConversation?.messages[messageCount - 1]?.status
      : undefined;

  // Auto-clear conversation after 15 minutes of inactivity without page reload
  useEffect(() => {
    if (messageCount === 0) return;

    lastActivityAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      resetSessionIfExpired();
    }, GREO_CHAT_SESSION_TIMEOUT_MS);

    const checkExpiry = () => {
      if (document.visibilityState === "visible") {
        resetSessionIfExpired();
      }
    };

    document.addEventListener("visibilitychange", checkExpiry);
    window.addEventListener("focus", checkExpiry);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", checkExpiry);
      window.removeEventListener("focus", checkExpiry);
    };
  }, [messageCount, lastMessageContent, resetSessionIfExpired]);

  useEffect(() => {
    if (!isOpen || !shouldAutoFollowRef.current) return;
    const threadEl = threadRef.current;
    if (!threadEl) return;
    const rafId = requestAnimationFrame(() => {
      threadEl.scrollTo({
        top: threadEl.scrollHeight,
        behavior: lastMessageStatus === "streaming" ? "auto" : "smooth",
      });
    });
    return () => cancelAnimationFrame(rafId);
  }, [messageCount, lastMessageContent, lastMessageStatus, isOpen]);

  const handleThreadScroll = () => {
    const el = threadRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    shouldAutoFollowRef.current = distanceFromBottom < 120;
  };

  /** Attempt recommended best model first; step down automatically if driver/VRAM rejects it */
  async function initializeWithAutomaticFallback(
    preferredId: string | null,
    compatibleIds: string[],
  ): Promise<boolean> {
    const order = [
      preferredId,
      "qwen2.5-1.5b-webgpu",
      "qwen3-0.6b-webgpu",
      "qwen3-0.6b-webgpu-fp32",
      "qwen2.5-0.5b-webgpu",
      "qwen2.5-0.5b-webgpu-fp32",
      "qwen2.5-0.5b-wasm",
    ].filter(
      (id, idx, arr): id is string =>
        Boolean(id) && compatibleIds.includes(id!) && arr.indexOf(id) === idx,
    );

    for (const candidateId of order) {
      const ok = await greoEngine.initializeModel(candidateId);
      if (ok) return true;
      if (greoEngine.getSnapshot().state === "paused") return false;
    }
    return false;
  }

  const appendOrUpdateAssistant = (
    convId: string,
    assistantMsgId: string,
    patch: Partial<GreoChatMessage>,
  ) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== convId) return c;
        const exists = c.messages.some((m) => m.id === assistantMsgId);
        const nextMessages = exists
          ? c.messages.map((m) =>
              m.id === assistantMsgId ? { ...m, ...patch } : m,
            )
          : [
              ...c.messages,
              {
                id: assistantMsgId,
                role: "assistant" as const,
                content: "",
                createdAt: Date.now(),
                ...patch,
              },
            ];
        return { ...c, updatedAt: Date.now(), messages: nextMessages };
      }),
    );
  };

  const handleSendMessage = async (
    promptOverride?: string,
    speakResponse = false,
  ) => {
    resetSessionIfExpired();
    const trimmed = (promptOverride ?? input).trim();
    if (!trimmed || !activeConversation) return;
    if (engineSnap.state === "generating") return;

    lastActivityAtRef.current = Date.now();
    shouldAutoFollowRef.current = true;
    greoSpeech.stop();
    greoVoiceInput.cancel();
    speechBaseRef.current = "";
    if (!promptOverride) setInput("");

    const convId = activeConversation.id;
    const priorHistory = activeConversation.messages;
    const userMsg: GreoChatMessage = {
      id: createId("usr"),
      role: "user",
      content: trimmed,
      createdAt: Date.now(),
      status: "complete",
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              title: c.messages.length === 0 ? trimmed.slice(0, 40) : c.title,
              updatedAt: Date.now(),
              messages: [...c.messages, userMsg],
            }
          : c,
      ),
    );

    const assistantMsgId = createId("asst");

    // Unsupported hardware OR fallback mode -> instant grounded portfolio response
    if (
      quickPortfolioMode ||
      (engineSnap.capabilities && !engineSnap.capabilities.canRunAnyLocalModel)
    ) {
      const answer = formatOfflinePortfolioAnswer(trimmed);
      appendOrUpdateAssistant(convId, assistantMsgId, {
        content: answer,
        status: "complete",
      });
      if (speakResponse) {
        greoSpeech.speak(assistantMsgId, answer);
      }
      return;
    }

    appendOrUpdateAssistant(convId, assistantMsgId, {
      content: "",
      status: "streaming",
    });

    // Ensure best compatible model finishes warming before generating tokens
    let ready = greoEngine.getSnapshot().state === "ready";
    if (!ready) {
      const caps =
        engineSnap.capabilities || (await greoEngine.detectEnvironment());
      ready = await initializeWithAutomaticFallback(
        caps.recommendedModelId,
        caps.compatibleModelIds,
      );
      if (!ready) {
        const answer = formatOfflinePortfolioAnswer(trimmed);
        appendOrUpdateAssistant(convId, assistantMsgId, {
          content: answer,
          status: "complete",
        });
        if (speakResponse) {
          greoSpeech.speak(assistantMsgId, answer);
        }
        return;
      }
    }

    const spec = getModelSpec(greoEngine.getSnapshot().loadedModelId);
    const {
      messages: boundedMessages,
      updatedSummary,
      isPortfolioGrounded,
    } = buildBoundedModelMessages({
      history: priorHistory,
      newUserPrompt: trimmed,
      maxContextTokens: spec?.maxContextTokens || 2560,
      existingRollingSummary: activeConversation.rollingSummary,
    });

    if (updatedSummary !== (activeConversation.rollingSummary || "")) {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId ? { ...c, rollingSummary: updatedSummary } : c,
        ),
      );
    }

    if (speakResponse) {
      greoSpeech.startStreamingSpeech(assistantMsgId);
    }

    try {
      const result = await greoEngine.generateStream({
        messages: boundedMessages,
        temperature: isPortfolioGrounded ? 0.18 : 0.45,
        onToken: (cleanText) => {
          appendOrUpdateAssistant(convId, assistantMsgId, {
            content: cleanText,
            status: "streaming",
          });
          if (speakResponse) {
            greoSpeech.pushStreamingMarkdown(assistantMsgId, cleanText);
          }
        },
      });
      const finalContent = result.text || "(No response generated.)";
      appendOrUpdateAssistant(convId, assistantMsgId, {
        content: finalContent,
        status: "complete",
        metrics: result.metrics,
      });
      if (speakResponse) {
        greoSpeech.finishStreamingSpeech(assistantMsgId, finalContent);
      }
    } catch (err) {
      if (speakResponse) {
        greoSpeech.stop();
      }
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== convId) return c;
          return {
            ...c,
            messages: c.messages.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    content: m.content
                      ? m.content
                      : `Interrupted: ${err instanceof Error ? err.message : "unknown error"}`,
                    status: m.content ? "stopped" : "error",
                  }
                : m,
            ),
          };
        }),
      );
    }
  };

  const handleStartDictation = () => {
    setVoiceMenuOpen(false);
    greoSpeech.stop();
    speechBaseRef.current = input.trim();
    void greoVoiceInput.start((transcript, autoSend) => {
      const merged = [speechBaseRef.current, transcript]
        .filter(Boolean)
        .join(" ");
      if (autoSend) {
        speechBaseRef.current = "";
        setInput("");
        void handleSendMessage(merged, true);
      } else {
        speechBaseRef.current = merged;
        setInput(merged);
        window.setTimeout(() => inputRef.current?.focus(), 20);
      }
    });
  };

  const handleComposerKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void handleSendMessage();
    }
  };

  // Switch cleanly to full-width multi-line composer when text reaches 2+ lines, and auto-grow up to ~5 lines
  useLayoutEffect(() => {
    const syncComposerLayout = () => {
      const el = inputRef.current;
      if (!el) return;

      if (!isMultiline) {
        if (el.clientWidth > 80) {
          narrowWidthPxRef.current = el.clientWidth - 4;
        }
        el.style.height = "36px";
        if (input.includes("\n") || el.scrollHeight > 46) {
          setIsMultiline(true);
          return;
        }
        el.style.height = "36px";
        return;
      }

      const font = window.getComputedStyle(el).font || "16px Geist, sans-serif";
      const measuredPx = measureTextPx(input, font);
      el.style.height = "26px";
      const naturalHeight = el.scrollHeight;
      const shouldCollapse =
        !input.includes("\n") &&
        (!input.trim() ||
          (naturalHeight <= 40 &&
            measuredPx < Math.max(80, narrowWidthPxRef.current - 20)));

      if (shouldCollapse) {
        setIsMultiline(false);
        return;
      }

      el.style.height = `${Math.max(26, Math.min(naturalHeight, 112))}px`;
    };

    syncComposerLayout();
    window.addEventListener("resize", syncComposerLayout);
    return () => window.removeEventListener("resize", syncComposerLayout);
  }, [input, isMultiline, isRendered, micSnap.status]);

  if (!isRendered && !isOpen) {
    return null;
  }

  const activeVoice =
    GREO_VOICE_OPTIONS.find((v) => v.id === speechSnap.voiceId) ||
    GREO_VOICE_OPTIONS[0];

  const emptyOrbState: OrbState =
    micSnap.status === "listening"
      ? "listening"
      : micSnap.status === "transcribing"
        ? "searching"
        : engineSnap.state === "downloading" ||
            engineSnap.state === "initializing"
          ? "connecting"
          : engineSnap.state === "error" && !quickPortfolioMode
            ? "breathing"
            : "working";

  const isPreparingEngine =
    engineSnap.state === "downloading" || engineSnap.state === "initializing";

  const cardInlineStyle: React.CSSProperties | undefined =
    viewportMetrics !== null
      ? ({
          "--greo-vh": `${viewportMetrics.height}px`,
          "--greo-vtop": `${viewportMetrics.offsetTop}px`,
        } as React.CSSProperties)
      : undefined;

  return createPortal(
    <div
      className={`gm-overlay greo-chat-overlay${isVisible ? " gm-overlay--open" : ""}${!isRendered ? " gm-overlay--hidden" : ""}`}
      onClick={onClose}
      data-cursor="disable"
      aria-hidden={!isOpen}
    >
      <div
        ref={cardRef}
        className="gm-card greo-chat-card"
        style={cardInlineStyle}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal={isOpen ? "true" : "false"}
        aria-label="Greo AI Assistant"
        data-lenis-prevent="true"
        tabIndex={isOpen ? 0 : -1}
      >
        <div className="gm-glow" aria-hidden="true" />

        {/* ── Preserved Minimal Header & Logo Look ────────── */}
        <header className="greo-minimal-header">
          <div className="gm-header-left">
            <div className="gm-logo-icon">
              <img
                src={logoWhite}
                alt="Greo"
                className="greo-mob-logo greo-logo--dark"
              />
              <img
                src={logoBlack}
                alt="Greo"
                className="greo-mob-logo greo-logo--light"
              />
            </div>
            <div className="gm-header-info">
              <span className="greo-min-title">Greo</span>
            </div>
          </div>

          <button
            type="button"
            className="gm-close-btn"
            onClick={onClose}
            aria-label="Close Greo window"
            data-cursor="disable"
            tabIndex={isOpen ? 0 : -1}
          >
            <IoClose className="gm-close-icon" />
          </button>
        </header>

        {/* Refined hairline loading bar (hidden on cached repeat visits) */}
        {(engineSnap.state === "downloading" ||
          engineSnap.state === "initializing") &&
          !engineSnap.progress.cached && (
            <div
              className="greo-hairline-progress"
              role="status"
              aria-live="polite"
            >
              <div className="greo-hairline-bar">
                {engineSnap.progress.progress > 0 ? (
                  <div
                    className="greo-hairline-fill"
                    style={{
                      width: `${Math.round(engineSnap.progress.progress * 100)}%`,
                    }}
                  />
                ) : (
                  <div className="greo-hairline-fill greo-hairline-fill--indeterminate" />
                )}
              </div>
              <div className="greo-hairline-meta">
                <span className="greo-hairline-status">
                  <ThinkingOrb
                    state="connecting"
                    size={20}
                    color={accentHex}
                    theme="auto"
                  />
                  <span>
                    {engineSnap.state === "initializing"
                      ? "Getting the assistant ready..."
                      : engineSnap.progress.downloadedMB &&
                          engineSnap.progress.totalMB
                        ? `Preparing Greo · ${engineSnap.progress.downloadedMB}/${engineSnap.progress.totalMB} MB`
                        : "Preparing Greo — first-time setup once."}
                  </span>
                </span>
                <button
                  type="button"
                  className="greo-hairline-cancel"
                  onClick={() => {
                    greoEngine.cancelDownload();
                    setQuickPortfolioMode(true);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

        {engineSnap.state === "error" && !quickPortfolioMode && (
          <div
            className="greo-hairline-progress"
            role="status"
            aria-live="polite"
          >
            <div className="greo-hairline-meta">
              <span className="greo-hairline-status">
                <ThinkingOrb
                  state="breathing"
                  size={20}
                  color={accentHex}
                  theme="auto"
                />
                <span>Setup paused. Retry or continue with quick answers.</span>
              </span>
              <button
                type="button"
                className="greo-hairline-cancel"
                onClick={() => {
                  const caps = engineSnap.capabilities;
                  void initializeWithAutomaticFallback(
                    caps?.recommendedModelId ?? null,
                    caps?.compatibleModelIds ?? [],
                  );
                }}
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* ── Clean Minimal Conversation Canvas ───────────── */}
        <main
          ref={threadRef}
          className="greo-thread"
          onScroll={handleThreadScroll}
        >
          {!activeConversation || activeConversation.messages.length === 0 ? (
            <div className="greo-empty-minimal">
              <div className="greo-empty-hero">
                <div className="greo-empty-orb-wrap">
                  <ThinkingOrb
                    state={emptyOrbState}
                    size={64}
                    frame={emptyOrbState === "working" ? greoHeroOrbFrame : undefined}
                    dots={emptyOrbState === "working" ? 1 : 1.3}
                    dotSize={emptyOrbState === "working" ? 1 : 1.04}
                    speed={emptyOrbState === "working" ? 0.9 : 1}
                    color={accentHex}
                    theme="auto"
                    style={{ width: 108, height: 108 }}
                    aria-label="Greo AI orb"
                  />
                </div>
                <h2 className="greo-empty-heading">
                  Hey. What would you like to explore?
                </h2>
                <p className="greo-empty-caption">
                  Ask me about Ashish&apos;s work, projects, or skills.
                </p>
              </div>

              <div className="greo-prompts-minimal" role="list">
                {GREO_SUGGESTED_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    role="listitem"
                    className="greo-prompt-row"
                    onClick={() => void handleSendMessage(item.prompt)}
                    data-cursor="disable"
                  >
                    <span className="greo-prompt-label">
                      {item.label}
                      <FiArrowUpRight
                        className="greo-prompt-arrow"
                        size={13}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="greo-messages-minimal">
              {activeConversation.messages.map((msg) => {
                const isUser = msg.role === "user";
                const isStreaming = msg.status === "streaming";
                const isCompletedAssistant =
                  !isUser &&
                  (msg.status === "complete" || msg.status === "stopped") &&
                  Boolean(msg.content.trim());
                const isSpeakingThis =
                  !isUser &&
                  speechSnap.activeMessageId === msg.id &&
                  (speechSnap.status === "speaking" ||
                    speechSnap.status === "loading");

                return (
                  <article
                    key={msg.id}
                    className={`greo-msg ${isUser ? "greo-msg--user" : "greo-msg--assistant"}${isSpeakingThis ? " greo-msg--speaking" : ""}`}
                  >
                    {isUser ? (
                      <div className="greo-user-bubble">{msg.content}</div>
                    ) : (
                      <div className="greo-assistant-wrap">
                        <div
                          className={`greo-assistant-clean${msg.status === "error" ? " is-error" : ""}`}
                        >
                          {msg.content ? (
                            <GreoMarkdown
                              content={msg.content}
                              isStreaming={isStreaming}
                            />
                          ) : (
                            <div
                              className="greo-orb-status"
                              role="status"
                              aria-label={
                                isPreparingEngine
                                  ? "Preparing Greo"
                                  : "Greo is thinking"
                              }
                            >
                              <ThinkingOrb
                                state={
                                  isPreparingEngine ? "connecting" : "solving"
                                }
                                size={32}
                                dots={1.15}
                                dotSize={1.08}
                                speed={1.08}
                                color={accentHex}
                                theme="auto"
                              />
                              <span className="greo-orb-status-text">
                                {isPreparingEngine
                                  ? "Preparing..."
                                  : "Thinking..."}
                              </span>
                            </div>
                          )}
                        </div>

                        {isStreaming && msg.content && !isSpeakingThis && (
                          <div
                            className="greo-orb-status greo-orb-status--writing"
                            aria-hidden="true"
                          >
                            <ThinkingOrb
                              state="composing"
                              size={32}
                              dots={1.15}
                              dotSize={1.08}
                              speed={1.1}
                              color={accentHex}
                              theme="auto"
                            />
                            <span className="greo-orb-status-text">
                              Writing...
                            </span>
                          </div>
                        )}

                        {(isCompletedAssistant || isSpeakingThis) && (
                          <GreoMessageActions
                            messageId={msg.id}
                            content={msg.content}
                            speech={speechSnap}
                          />
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </main>

        {/* ── Floated Minimal Pill Prompt Bar ─────────────── */}
        <footer className="greo-floated-dock">
          <div ref={composerAnchorRef} className="greo-composer-anchor">
            {voiceMenuOpen && (
              <div
                className="greo-voice-popover"
                role="listbox"
                aria-label="Voice selection"
              >
                <div className="greo-popover-heading">Voice</div>
                {GREO_VOICE_OPTIONS.map((option) => {
                  const selected = option.id === speechSnap.voiceId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      className={`greo-voice-option${selected ? " is-selected" : ""}`}
                      onClick={() => {
                        greoSpeech.setVoice(option.id);
                        setVoiceMenuOpen(false);
                      }}
                      data-cursor="disable"
                    >
                      <span className="greo-voice-option-main">
                        <span className="greo-voice-option-name">
                          {option.name}
                        </span>
                        <span className="greo-voice-option-role">
                          {option.role}
                        </span>
                      </span>
                      {selected && (
                        <Check
                          size={13}
                          className="greo-voice-check"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {micSnap.status === "listening" ||
            micSnap.status === "transcribing" ? (
              <GreoDictationBar
                status={micSnap.status}
                progress={micSnap.progress}
                onCancel={() => greoVoiceInput.cancel()}
                onStopToInput={() => greoVoiceInput.finish(false)}
                onStopAndSend={() => greoVoiceInput.finish(true)}
              />
            ) : (
              <form
                className={`greo-floated-pill${isMultiline ? " is-multiline" : ""}`}
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleSendMessage();
                }}
              >
                <textarea
                  ref={inputRef}
                  rows={1}
                  className="greo-composer-input"
                  value={input}
                  onChange={(e) => {
                    const val = e.target.value;
                    speechBaseRef.current = val.trim();
                    setInput(val);
                  }}
                  onKeyDown={handleComposerKeyDown}
                  placeholder="Ask Greo..."
                  aria-label="Ask Greo"
                  maxLength={2000}
                  autoComplete="off"
                />

                <div className="greo-pill-actions">
                  <button
                    type="button"
                    className={`greo-voice-caret-trigger${voiceMenuOpen ? " is-open" : ""}`}
                    onClick={() => setVoiceMenuOpen((v) => !v)}
                    aria-haspopup="listbox"
                    aria-expanded={voiceMenuOpen}
                    aria-label={`Voice: ${activeVoice.name}`}
                    data-cursor="disable"
                  >
                    <span>{activeVoice.name}</span>
                    <ChevronDown
                      size={11}
                      strokeWidth={2.2}
                      className="greo-voice-caret-icon"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    className="greo-pill-icon-btn"
                    onClick={handleStartDictation}
                    disabled={!micSnap.supported}
                    aria-label="Speak message"
                    title={
                      !micSnap.supported
                        ? "Microphone unsupported in this browser"
                        : micSnap.error
                          ? micSnap.error
                          : "Speak message"
                    }
                    data-cursor="disable"
                  >
                    <Mic size={15} strokeWidth={2.05} aria-hidden="true" />
                  </button>

                  {engineSnap.state === "generating" ? (
                    <button
                      type="button"
                      className="greo-send-btn greo-send-btn--stop"
                      onClick={() => greoEngine.stopGeneration()}
                      aria-label="Stop generating"
                      data-cursor="disable"
                    >
                      <Square size={12} fill="currentColor" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className={`greo-send-btn${input.trim() ? " is-ready" : ""}`}
                      disabled={!input.trim()}
                      aria-label="Send message"
                      data-cursor="disable"
                    >
                      <ArrowUp size={16} strokeWidth={2.4} />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
