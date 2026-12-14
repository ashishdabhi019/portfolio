import React, { useEffect, useState } from "react";
import { ArrowUp, Loader2, Square, X } from "lucide-react";
import { greoVoiceInput, type MicStatus } from "../../services/greo/voiceInputService";

interface GreoDictationBarProps {
  status: Extract<MicStatus, "listening" | "transcribing">;
  progress: number | null;
  onCancel: () => void;
  onStopToInput: () => void;
  onStopAndSend: () => void;
}

export const GreoDictationBar: React.FC<GreoDictationBarProps> = ({
  status,
  progress,
  onCancel,
  onStopToInput,
  onStopAndSend,
}) => {
  const [levels, setLevels] = useState<number[]>(() => Array(38).fill(0.06));

  useEffect(() => {
    return greoVoiceInput.subscribeLevels(setLevels);
  }, []);

  const isTranscribing = status === "transcribing";
  const pct =
    isTranscribing && progress !== null && progress > 0 && progress < 1
      ? ` ${Math.round(progress * 100)}%`
      : "";

  return (
    <div className="greo-floated-pill greo-dictation-pill" role="region" aria-label="Voice dictation">
      <button
        type="button"
        className="greo-dict-btn"
        onClick={onCancel}
        aria-label="Cancel voice input"
        title="Cancel"
        data-cursor="disable"
      >
        <X size={15} strokeWidth={2.2} aria-hidden="true" />
      </button>

      {isTranscribing ? (
        <div className="greo-wave-status" role="status">
          <Loader2 size={14} className="greo-spin" aria-hidden="true" />
          <span>Transcribing{pct}...</span>
        </div>
      ) : (
        <div className="greo-wave-track" aria-hidden="true">
          {levels.map((lv, idx) => {
            const heightPx = Math.round(2.5 + lv * 18);
            const opacity = lv <= 0.08 ? 0.36 : Math.min(1, 0.55 + lv * 0.45);
            return (
              <span
                key={idx}
                className="greo-wave-bar"
                style={{
                  height: `${heightPx}px`,
                  opacity,
                }}
              />
            );
          })}
        </div>
      )}

      <button
        type="button"
        className="greo-dict-btn"
        onClick={onStopToInput}
        disabled={isTranscribing}
        aria-label="Stop and keep text"
        title="Stop and edit text"
        data-cursor="disable"
      >
        <Square size={10} fill="currentColor" aria-hidden="true" />
      </button>

      <button
        type="button"
        className="greo-send-btn is-ready"
        onClick={onStopAndSend}
        disabled={isTranscribing}
        aria-label="Send spoken message"
        title="Send spoken message"
        data-cursor="disable"
      >
        <ArrowUp size={16} strokeWidth={2.4} aria-hidden="true" />
      </button>
    </div>
  );
};
