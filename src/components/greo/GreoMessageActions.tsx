import React, { useState } from "react";
import { Check, Copy, Loader2, Square, Volume2 } from "lucide-react";
import {
  greoSpeech,
  markdownToReadableText,
  type SpeechSnapshot,
} from "../../services/greo/speechService";

interface GreoMessageActionsProps {
  messageId: string;
  content: string;
  speech: SpeechSnapshot;
}

export const GreoMessageActions: React.FC<GreoMessageActionsProps> = ({
  messageId,
  content,
  speech,
}) => {
  const [copied, setCopied] = useState(false);

  const isThisMessageActive = speech.activeMessageId === messageId;
  const isLoading = isThisMessageActive && speech.status === "loading";
  const isSpeaking = isThisMessageActive && speech.status === "speaking";
  const isActive = isLoading || isSpeaking;

  const handleCopy = async () => {
    const plainText = markdownToReadableText(content, false);
    if (!plainText) return;
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback via temporary hidden textarea if Clipboard API restricted
      const el = document.createElement("textarea");
      el.value = plainText;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleSpeakToggle = () => {
    if (isActive) {
      greoSpeech.stop();
      return;
    }
    greoSpeech.speak(messageId, content);
  };

  const progressPct =
    isLoading && speech.loadProgress !== null && speech.loadProgress > 0 && speech.loadProgress < 1
      ? Math.round(speech.loadProgress * 100)
      : null;

  return (
    <div
      className={`greo-msg-actions${isThisMessageActive || copied ? " greo-msg-actions--pinned" : ""}`}
      role="toolbar"
      aria-label="Message actions"
    >
      <button
        type="button"
        className={`greo-action-btn${copied ? " is-copied" : ""}`}
        onClick={() => void handleCopy()}
        aria-label={copied ? "Copied response" : "Copy response"}
        title={copied ? "Copied" : "Copy response"}
        data-cursor="disable"
      >
        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        {copied && <span className="greo-action-feedback">Copied</span>}
      </button>

      <button
        type="button"
        className={`greo-action-btn${isActive ? " is-active" : ""}`}
        onClick={handleSpeakToggle}
        aria-label={isActive ? "Stop voice" : "Read response aloud"}
        title={
          !speech.supported
            ? "Audio playback unavailable in this browser"
            : isLoading
              ? "Preparing voice · tap to stop"
              : isSpeaking
                ? "Stop"
                : "Read aloud"
        }
        disabled={!speech.supported}
        data-cursor="disable"
      >
        {isLoading ? (
          <Loader2 size={13} className="greo-spin" aria-hidden="true" />
        ) : isSpeaking ? (
          <Square size={11} fill="currentColor" aria-hidden="true" />
        ) : (
          <Volume2 size={14} aria-hidden="true" />
        )}
        {isLoading && (
          <span className="greo-action-feedback">
            {progressPct !== null ? `${progressPct}%` : "Voice..."}
          </span>
        )}
        {isSpeaking && <span className="greo-action-feedback">Stop</span>}
      </button>

      {isThisMessageActive && speech.notice && (
        <span className="greo-speech-notice" role="status">
          {speech.notice}
        </span>
      )}
    </div>
  );
};
