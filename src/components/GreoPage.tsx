import { lazy, Suspense, useEffect, useRef, useState } from "react";
import logoWhite from "../assets/logo_white.png";
import logoBlack from "../assets/logo_black.png";
import "./styles/GreoPage.css";
import GlassSurface from "./GlassSurface";

// Lazy-load the local AI runtime and ChatGPT-style modal ONLY when Greo is opened
const GreoChatModal = lazy(() => import("./greo/GreoChatModal"));

export function GreoModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [hasActivated, setHasActivated] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setHasActivated(true);
    }
  }, [isOpen]);

  if (!hasActivated && !isOpen) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <GreoChatModal isOpen={isOpen} onClose={onClose} />
    </Suspense>
  );
}

/* ─────────────────────────────────────────────────────────
   GreoButton — floating button shown on the main portfolio
   ───────────────────────────────────────────────────────── */
export function GreoButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    // Hysteresis buffer prevents rapid jitter/flicker when cursor grazes the perimeter
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      <div
        id="greo-trigger-wrapper"
        role="button"
        aria-label={isOpen ? "Close Greo window" : "Open Greo status"}
        data-cursor="disable"
        onClick={() => setIsOpen((prev) => !prev)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ cursor: "pointer" }}
        className={`${isOpen ? "is-open is-active" : ""} ${isHovered ? "is-hovered" : ""}`}
      >
        {/* Soft accent glow halo radiating outward */}
        <div className="greo-border-glow" aria-hidden="true">
          <div className="greo-border-glow-core" />
        </div>

        {/* Real GlassSurface backdrop for the expanded pill */}
        <div className="greo-trigger-bg" aria-hidden="true">
          <GlassSurface
            width="100%"
            height="100%"
            borderRadius={100}
            distortionScale={-180}
            displace={0.5}
            backgroundOpacity={0.12}
            className="greo-pill-glass"
          />
        </div>

        {/* Crisp border beam / shine tracing around the perimeter */}
        <div className="greo-border-shine" aria-hidden="true">
          <div className="greo-border-shine-core" />
        </div>

        <button id="greo-ring-btn" aria-label="Open Greo status" tabIndex={-1}>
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
        </button>
        <div id="greo-trigger-label">
          <span className="greo-label-title">Ask Greo</span>
          <span className="greo-label-status">
            <span className="greo-status-dot" aria-hidden="true" />
            ONLINE NOW
          </span>
        </div>
      </div>

      <GreoModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}

export default GreoButton;
