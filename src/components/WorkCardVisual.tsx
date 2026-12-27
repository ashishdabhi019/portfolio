import { useId } from "react";
import { MockupVariant } from "../data/projectsData";
import OpticIdStoreCanvas from "./OpticIdStoreCanvas";
import greoLogoWhite from "../assets/logo_white.png";
import "./styles/WorkCardVisual.css";

/** Shared industrial conveyor bottle-crate SVG reused by Lumina AI and Crate Tracker. */
function BottleCrateSvg({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 36 28" className={className} fill="none">
      {/* 3 Bottles standing inside crate */}
      <rect x="5" y="2" width="5" height="9" rx="1.5" fill="rgba(255,255,255,0.88)" />
      <rect x="6" y="0.5" width="3" height="2.2" rx="0.8" fill="currentColor" />
      <rect x="15.5" y="2" width="5" height="9" rx="1.5" fill="rgba(255,255,255,0.88)" />
      <rect x="16.5" y="0.5" width="3" height="2.2" rx="0.8" fill="currentColor" />
      <rect x="26" y="2" width="5" height="9" rx="1.5" fill="rgba(255,255,255,0.88)" />
      <rect x="27" y="0.5" width="3" height="2.2" rx="0.8" fill="currentColor" />
      {/* Molded Industrial Crate Body */}
      <rect x="1.5" y="9.5" width="33" height="17" rx="3" fill="currentColor" />
      <rect x="4" y="12" width="7" height="11" rx="1.2" fill="rgba(0,0,0,0.22)" />
      <rect x="14.5" y="12" width="7" height="11" rx="1.2" fill="rgba(0,0,0,0.22)" />
      <rect x="25" y="12" width="7" height="11" rx="1.2" fill="rgba(0,0,0,0.22)" />
      <rect x="12" y="10.2" width="12" height="1.6" rx="0.8" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}

/** Top-down 5x4 bottle crate slots for Crate Tracker live presence matrix (18 present, 2 empty). */
const CRATE_MATRIX_SLOTS = [
  true, true, true, true, true,
  true, false, true, true, true,
  true, true, true, true, true,
  true, true, true, false, true,
];

/** Precomputed 16 evenly spaced crimp tooth coordinates around a 24x24 crown cap center. */
const CROWN_CRIMP_POINTS = Array.from({ length: 16 }, (_, idx) => {
  const angle = (idx * Math.PI) / 8;
  return {
    cx: +(12 + 5.55 * Math.cos(angle)).toFixed(2),
    cy: +(12 + 5.55 * Math.sin(angle)).toFixed(2),
  };
});

/** Detailed industrial bottle crate for Crate Tracker conveyor animation. */
function InspectionCrateSvg({
  className,
  emptyIdx,
}: {
  className: string;
  emptyIdx?: number;
}) {
  const bottleXs = [4.5, 11.5, 18.5, 25.5, 32.5];
  return (
    <svg viewBox="0 0 42 30" className={className} fill="none">
      {bottleXs.map((x, idx) =>
        idx === emptyIdx ? (
          <g key={x} opacity="0.42">
            <rect
              x={x}
              y="3.5"
              width="4.5"
              height="7"
              rx="1.2"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="1.8 1.4"
            />
          </g>
        ) : (
          <g key={x}>
            {/* Tapered amber/light bottle neck & shoulder */}
            <path
              d={`M${x} 10.6 L${x + 0.55} 4.8 C${x + 0.7} 3.6 ${x + 1.15} 3.1 ${x + 1.4} 2.4 H${x + 3.4} C${x + 3.65} 3.1 ${x + 4.1} 3.6 ${x + 4.25} 4.8 L${x + 4.8} 10.6 Z`}
              fill="#3d2316"
            />
            <path
              d={`M${x + 1.1} 9.8 L${x + 1.4} 4.6`}
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="0.7"
              strokeLinecap="round"
            />
            {/* Metallic flanged crown bottle cap */}
            <rect
              x={x + 0.75}
              y="1.0"
              width="3.3"
              height="1.55"
              rx="0.55"
              fill="#ece6de"
              stroke="#8c837a"
              strokeWidth="0.35"
            />
            <line
              x1={x + 1.25}
              y1="1.45"
              x2={x + 3.15}
              y2="1.45"
              stroke="#ffffff"
              strokeWidth="0.45"
              strokeLinecap="round"
            />
          </g>
        ),
      )}
      {/* Molded Industrial Crate Frame */}
      <rect x="1.5" y="10.2" width="39" height="18.2" rx="3" fill="currentColor" />
      <rect x="4" y="12.6" width="7.2" height="12.6" rx="1.4" fill="rgba(0,0,0,0.22)" />
      <rect x="13" y="12.6" width="7.2" height="12.6" rx="1.4" fill="rgba(0,0,0,0.22)" />
      <rect x="22" y="12.6" width="7.2" height="12.6" rx="1.4" fill="rgba(0,0,0,0.22)" />
      <rect x="31" y="12.6" width="7.2" height="12.6" rx="1.4" fill="rgba(0,0,0,0.22)" />
      <rect x="14" y="10.9" width="14" height="1.6" rx="0.8" fill="rgba(255,255,255,0.34)" />
    </svg>
  );
}

/** Realistic top-down amber bottle + crimped metallic crown cap for the 4x5 inspection matrix. */
function TopBottleCapSvg({ className }: { className: string }) {
  const uid = useId().replace(/:/g, "");
  const glassId = `ct-glass-${uid}`;
  const capId = `ct-cap-${uid}`;

  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <defs>
        <radialGradient id={glassId} cx="36%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#6b3416" />
          <stop offset="52%" stopColor="#2e1509" />
          <stop offset="100%" stopColor="#140804" />
        </radialGradient>
        <radialGradient id={capId} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="38%" stopColor="#ebe5dc" />
          <stop offset="78%" stopColor="#c5bcb2" />
          <stop offset="100%" stopColor="#8d847b" />
        </radialGradient>
      </defs>

      {/* Dark glass bottle cylinder filling the crate cell */}
      <circle cx="12" cy="12" r="10.4" fill={`url(#${glassId})`} />
      {/* Subtle outer glass specular arcs */}
      <path
        d="M4.8 8.2A8.4 8.4 0 0 1 13.8 3.9"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M16.8 17.6A7.6 7.6 0 0 1 9.5 19.6"
        stroke="rgba(255,190,130,0.18)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Cap drop shadow onto bottle shoulder */}
      <circle cx="12.2" cy="12.5" r="6.4" fill="rgba(0,0,0,0.48)" />

      {/* 16 fluted scalloped crown cap teeth */}
      {CROWN_CRIMP_POINTS.map((pt, i) => (
        <circle
          key={i}
          cx={pt.cx}
          cy={pt.cy}
          r="0.95"
          fill="#aba298"
          stroke="#6d655d"
          strokeWidth="0.3"
        />
      ))}

      {/* Brushed metallic crown cap top surface */}
      <circle
        cx="12"
        cy="12"
        r="5.35"
        fill={`url(#${capId})`}
        stroke="#7e756c"
        strokeWidth="0.35"
      />
      {/* Concentric embossed ridge & highlight */}
      <circle
        cx="12"
        cy="12"
        r="3.85"
        stroke="rgba(90,82,74,0.35)"
        strokeWidth="0.55"
      />
      <circle
        cx="12"
        cy="12"
        r="3.3"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="0.45"
      />
      <path
        d="M9.6 9.8A3.2 3.2 0 0 1 13.6 9.1"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function WorkCardVisual({ variant }: { variant: MockupVariant }) {
  switch (variant) {
    case "lumina":
      return (
        <div className="wp-mockup wp-mockup--lumina" aria-hidden="true">
          <div className="wp-lm-status">
            <span className="wp-bf-live-dot" />
            <span>LIVE CONVEYOR APP · EDGE RAG</span>
          </div>

          {/* Live Conveyor Belt Telemetry & Bottle Crates (Top Panel) */}
          <div className="wp-lm-belt-bar">
            <div className="wp-lm-belt-meta">
              <span className="wp-lm-belt-label">BELT LINE B-04 · ACTIVE</span>
              <div className="wp-lm-params">
                <span>1.8 m/s</span>
                <span>84% Load</span>
                <span>62°C</span>
              </div>
            </div>
            <div className="wp-lm-conveyor-stage">
              <div className="wp-lm-conveyor">
                <span className="wp-lm-belt-track" />
              </div>
              {[1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  className={`wp-lm-crate wp-lm-crate--${slot}`}
                >
                  <BottleCrateSvg className="wp-lm-crate-svg" />
                </div>
              ))}
            </div>
          </div>

          {/* Embedded Operator & Manager Chatbot (Bottom Panel) */}
          <div className="wp-lm-window">
            <div className="wp-lm-chatbox">
              <div className="wp-lm-chat-head">
                <div className="wp-lm-chat-id">
                  <svg
                    viewBox="0 0 24 24"
                    className="wp-lm-spark-svg"
                    fill="currentColor"
                  >
                    <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4Z" />
                  </svg>
                  <strong>Lumina AI</strong>
                </div>
                <span className="wp-lm-role-tag">
                  Manager · Operator · Worker
                </span>
              </div>

              <div className="wp-lm-msgs">
                <div className="wp-lm-msg wp-lm-msg--user">
                  Belt speed threshold &amp; jam SOP policy?
                </div>
                <div className="wp-lm-msg wp-lm-msg--bot">
                  <div className="wp-lm-bot-top">
                    <div className="wp-lm-bot-chips">
                      <span className="wp-lm-bot-badge">SOP §4.2</span>
                      <span>Policy Verified</span>
                    </div>
                    <span className="wp-lm-bot-latency">18ms RAG</span>
                  </div>
                  <p>
                    Run belt at <strong>1.8 m/s</strong> nominal. Auto-halt locks
                    if crate jam &gt;90% load; clear chute photo-eye before reset.
                    <span className="wp-lm-cursor" />
                  </p>
                  <div className="wp-lm-reply-grid">
                    <div className="wp-lm-metric">
                      <span>BELT CAP</span>
                      <strong>≤ 2.0 m/s</strong>
                    </div>
                    <div className="wp-lm-metric">
                      <span>JAM STOP</span>
                      <strong>&gt; 90% Load</strong>
                    </div>
                    <div className="wp-lm-metric">
                      <span>MOTOR MAX</span>
                      <strong>75°C Safe</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="wp-lm-input">
                <span>Ask policy, belt threshold or parameter...</span>
                <span className="wp-lm-send">↑</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "intellidoc":
      return (
        <div className="wp-mockup wp-mockup--intellidoc" aria-hidden="true">
          <div className="wp-id-status">
            <span className="wp-bf-live-dot" />
            <span>AI PDF &amp; INVOICE READER</span>
          </div>

          <div className="wp-id-stage">
            {/* Left Panel: Uploaded Invoice / Contract PDF */}
            <div className="wp-id-doc">
              <div className="wp-id-doc-head">
                <span className="wp-id-doc-type">PDF</span>
                <span className="wp-id-doc-name">Invoice_4092.pdf</span>
              </div>

              <div className="wp-id-doc-body">
                <div className="wp-id-doc-row">
                  <span>SCANNED DOCUMENT</span>
                  <strong>Apex Logistics</strong>
                </div>
                <div className="wp-id-doc-skeleton">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="wp-id-doc-total">
                  <span>TOTAL AMOUNT</span>
                  <strong>$14,820.00</strong>
                </div>
              </div>

              <span className="wp-id-beam" />
            </div>

            {/* Center Plain-Language Conversion Arrow */}
            <div className="wp-id-bridge">
              <span className="wp-id-bridge-tag">AI</span>
              <span className="wp-id-bridge-arrow">→</span>
            </div>

            {/* Right Panel: Clean Ready-to-Use Extracted Data */}
            <div className="wp-id-json">
              <div className="wp-id-json-head">
                <strong>Clean Extracted Data</strong>
                <span className="wp-id-ok">✓ Auto-Filled</span>
              </div>

              <div className="wp-id-fields">
                <div className="wp-id-field wp-id-code-line--hl">
                  <span>Company</span>
                  <strong>Apex Logistics</strong>
                </div>
                <div className="wp-id-field wp-id-code-line--hl2">
                  <span>Invoice #</span>
                  <strong>INV-4092</strong>
                </div>
                <div className="wp-id-field wp-id-code-line--hl3">
                  <span>Due Date</span>
                  <strong>15 Dec 2025</strong>
                </div>
                <div className="wp-id-field wp-id-field--accent">
                  <span>Total</span>
                  <strong>$14,820.00 ✓</strong>
                </div>
              </div>

              <div className="wp-id-meter">
                <span className="wp-id-meter-fill" />
              </div>
            </div>
          </div>

          <div className="wp-id-hints">
            <span>PDF / Scan Upload</span>
            <span>Auto Table Read</span>
            <span>Zero Manual Typing</span>
          </div>
        </div>
      );

    case "greo":
      return (
        <div className="wp-mockup wp-mockup--greo" aria-hidden="true">
          <div className="wp-gr-status">
            <span className="wp-bf-live-dot" />
            <span>GREO · OFFLINE AI CHAT &amp; HOME</span>
          </div>

          <div className="wp-gr-grid">
            {/* Left Panel: ChatGPT/Claude-Style Offline AI Chat + Voice */}
            <div className="wp-gr-panel wp-gr-panel--chat">
              <div className="wp-gr-panel-head">
                <div className="wp-gr-id">
                  <div className="wp-gr-orb">
                    <span className="wp-gr-orb-ring" />
                    <img
                      src={greoLogoWhite}
                      alt=""
                      className="wp-gr-orb-logo"
                      draggable={false}
                    />
                  </div>
                  <strong>Greo AI Chat</strong>
                </div>
                <span className="wp-gr-badge">Local LLM</span>
              </div>

              <div className="wp-gr-chat-thread">
                <div className="wp-gr-msg wp-gr-msg--user">
                  Open curtains, set 22°C &amp; schedule my 10 AM standup.
                </div>

                <div className="wp-gr-msg wp-gr-msg--ai">
                  <div className="wp-gr-ai-meta">
                    <div className="wp-gr-waves">
                      {[38, 76, 98, 56, 90, 68].map((h, i) => (
                        <span key={i} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    <span>Assistant Ready</span>
                  </div>
                  <p>
                    Done — curtains open, climate set to <strong>22°C</strong>{" "}
                    &amp; 10 AM meeting brief prepared.
                  </p>
                </div>
              </div>

              <div className="wp-gr-chat-input">
                <span>Ask anything, plan day or control home...</span>
                <span className="wp-gr-send">↑</span>
              </div>
            </div>

            {/* Right Column: Compact Home Tiles + Compact Greo App Controls */}
            <div className="wp-gr-right-col">
              <div className="wp-gr-card">
                <div className="wp-gr-panel-head">
                  <strong>Home Control</strong>
                  <span className="wp-gr-mini-meta">4 Active</span>
                </div>

                <div className="wp-gr-tiles">
                  <div className="wp-gr-tile wp-gr-tile--1">
                    <div className="wp-gr-tile-ico">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="16" rx="2" />
                        <path d="M12 4v16M7 4c1 5 1 11 0 16M17 4c-1 5-1 11 0 16" />
                      </svg>
                    </div>
                    <div className="wp-gr-tile-txt">
                      <span>Curtains &amp; Win</span>
                      <strong>Open 80%</strong>
                    </div>
                  </div>

                  <div className="wp-gr-tile wp-gr-tile--2">
                    <div className="wp-gr-tile-ico">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 14.76V3.5a2 2 0 0 0-4 0v11.26a4 4 0 1 0 4 0z" />
                      </svg>
                    </div>
                    <div className="wp-gr-tile-txt">
                      <span>Climate</span>
                      <strong>22.0°C</strong>
                    </div>
                  </div>

                  <div className="wp-gr-tile wp-gr-tile--3">
                    <div className="wp-gr-tile-ico">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
                      </svg>
                    </div>
                    <div className="wp-gr-tile-txt">
                      <span>Home Tasks</span>
                      <strong>Lights Auto</strong>
                    </div>
                  </div>

                  <div className="wp-gr-tile wp-gr-tile--4">
                    <div className="wp-gr-tile-ico">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                    </div>
                    <div className="wp-gr-tile-txt">
                      <span>Meetings</span>
                      <strong>10 AM Ready</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="wp-gr-card wp-gr-card--app">
                <div className="wp-gr-panel-head">
                  <strong>Greo App</strong>
                  <span className="wp-gr-app-tag">Manual Tune</span>
                </div>

                <div className="wp-gr-controls">
                  <div className="wp-gr-ctrl-row">
                    <span className="wp-gr-ctrl-lbl">VOICE</span>
                    <div className="wp-gr-seg wp-gr-seg--voice">
                      <span>Aria</span>
                      <span>Atlas</span>
                      <span>Nova</span>
                    </div>
                  </div>

                  <div className="wp-gr-ctrl-row">
                    <span className="wp-gr-ctrl-lbl">MODE</span>
                    <div className="wp-gr-seg wp-gr-seg--mode">
                      <span>Home</span>
                      <span>Chat</span>
                      <span>Sleep</span>
                    </div>
                  </div>

                  <div className="wp-gr-ctrl-row">
                    <span className="wp-gr-ctrl-lbl">PITCH</span>
                    <div className="wp-gr-slider-wrap">
                      <div className="wp-gr-slider">
                        <span className="wp-gr-slider-fill" />
                        <span className="wp-gr-slider-thumb" />
                      </div>
                      <strong className="wp-gr-pitch-val">1.04x</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="wp-gr-footer">
            <span className="wp-gr-footer-label">
              OFFLINE AI CHATBOT · VOICE, MODE, PITCH &amp; SMART HOME AUTOMATION
            </span>
            <span className="wp-gr-footer-stat">100% Offline Local ✓</span>
          </div>
        </div>
      );

    case "luma":
      return (
        <div className="wp-mockup wp-mockup--luma" aria-hidden="true">
          <div className="wp-lu-status">
            <span className="wp-bf-live-dot" />
            <span>LUMA · HUMAN VOICE &amp; SOCIAL AGENT</span>
          </div>

          <div className="wp-lu-grid">
            {/* Left Panel: Live Human-Tone Voice Call & Product Demo */}
            <div className="wp-lu-panel">
              <div className="wp-lu-panel-head">
                <div className="wp-lu-caller">
                  <span className="wp-lu-avatar">
                    <svg
                      viewBox="0 0 24 24"
                      width="11"
                      height="11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <span className="wp-lu-call-title">Call · 01:42</span>
                </div>
                <span className="wp-lu-human">Human Voice</span>
              </div>

              <div className="wp-lu-flow">
                <div className="wp-lu-step">
                  <div className="wp-lu-step-head">
                    <div className="wp-lu-waves">
                      {[36, 72, 96, 54, 88, 62, 42].map((h, i) => (
                        <span key={i} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    <span className="wp-lu-tag">Voice → Text</span>
                  </div>
                  <p className="wp-lu-spoken">
                    &quot;Hey, what&apos;s the price &amp; key features?&quot;
                  </p>
                </div>

                <div className="wp-lu-step wp-lu-step--agent">
                  <div className="wp-lu-step-head">
                    <span className="wp-lu-tag wp-lu-tag--accent">
                      Text → Voice
                    </span>
                    <div className="wp-lu-waves wp-lu-waves--reply">
                      {[42, 86, 60, 94, 52, 78, 38].map((h, i) => (
                        <span key={i} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                  <p className="wp-lu-spoken">
                    &quot;It&apos;s $49/mo with 24/7 AI chat, live demos &amp;
                    auto-sync. Want a quick walkthrough?&quot;
                  </p>
                </div>
              </div>

              <div className="wp-lu-tags">
                <span>Live Call Demo</span>
                <span>Natural Tone ✓</span>
              </div>
            </div>

            {/* Right Panel: Authentic Customer WhatsApp & Instagram Chat UI */}
            <div className="wp-lu-panel wp-lu-panel--social">
              <div className="wp-lu-chat-top">
                <div className="wp-lu-chat-peer">
                  <span className="wp-lu-chat-back" aria-hidden="true">‹</span>
                  <span className="wp-lu-chat-av">L</span>
                  <div className="wp-lu-chat-peer-info">
                    <div className="wp-lu-chat-name">
                      <strong>Luma AI</strong>
                      <svg viewBox="0 0 24 24" className="wp-lu-verified" fill="currentColor" aria-hidden="true">
                        <path d="M12 2l2.4 2.1 3.1-.3.8 3 2.7 1.6-.9 3 1.1 2.9-2.5 1.8-.5 3.1-3.1-.1L12 22l-2.6-1.9-3.1.1-.5-3.1-2.5-1.8 1.1-2.9-.9-3 2.7-1.6.8-3 3.1.3L12 2zm-1.1 13.1l5.2-5.2-1.2-1.2-4 4-1.9-1.9-1.2 1.2 3.1 3.1z" />
                      </svg>
                    </div>
                    <span className="wp-lu-chat-sub">WhatsApp · Insta · online</span>
                  </div>
                </div>

                <div className="wp-lu-chat-actions" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="1" />
                    <circle cx="19" cy="12" r="1" />
                    <circle cx="5" cy="12" r="1" />
                  </svg>
                </div>
              </div>

              <div className="wp-lu-msgs">
                <span className="wp-lu-day">Today</span>
                <div className="wp-lu-msg wp-lu-msg--in">
                  <span>Hi! Can you share product price &amp; key features?</span>
                  <time>9:56 PM ✓✓</time>
                </div>
                <div className="wp-lu-msg wp-lu-msg--out">
                  <span>
                    Hey! Pro is $49/mo with instant AI replies, live demos &amp;
                    order tracking.
                  </span>
                  <time>9:56 PM</time>
                </div>
                <div className="wp-lu-msg wp-lu-msg--in wp-lu-msg--late">
                  <span>Also my login keeps timing out!</span>
                  <time>9:57 PM ✓✓</time>
                </div>
                <div className="wp-lu-msg wp-lu-msg--out wp-lu-msg--solve wp-lu-msg--late">
                  <span>
                    Refreshed your session — try signing in now, all sorted!
                  </span>
                  <time>9:57 PM</time>
                </div>
              </div>

              <div className="wp-lu-chat-foot">
                <span className="wp-lu-chat-plus" aria-hidden="true">+</span>
                <div className="wp-lu-chat-input">
                  <span>Type a message...</span>
                  <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </div>
                <span className="wp-lu-wa-mic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor">
                    <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Strip: 24/7 Business Growth Impact */}
          <div className="wp-lu-grow">
            <div className="wp-lu-grow-top">
              <span className="wp-lu-grow-label">
                WHISPER · PIPER TTS · LIVEKIT · CALLS &amp; DMs
              </span>
              <span className="wp-lu-grow-stat">+42% Business Growth ↑</span>
            </div>
            <div className="wp-lu-meter">
              <span className="wp-lu-meter-fill" />
            </div>
          </div>
        </div>
      );

    case "cratetracker":
      return (
        <div className="wp-mockup wp-mockup--crate" aria-hidden="true">
          <div className="wp-ct-status">
            <span className="wp-bf-live-dot" />
            <span>FIRSTSTEPAI · CRATE TRACKER LIVE</span>
          </div>

          <div className="wp-ct-layout">
            {/* Left Side: Pole-Mounted Vision Rig + Optical Cone + Moving Conveyor Crates */}
            <div className="wp-ct-cam-scene">
              <div className="wp-ct-stage">
                {/* Structural Vertical Poles + Top Mounting Crossbar */}
                <span className="wp-ct-pole wp-ct-pole--l" />
                <span className="wp-ct-pole wp-ct-pole--r" />
                <div className="wp-ct-crossbar">
                  <span className="wp-ct-bracket wp-ct-bracket--l" />
                  <span className="wp-ct-bracket wp-ct-bracket--r" />
                  <div className="wp-ct-lightbar" />

                  {/* Center Camera on Vertical Mast Pole */}
                  <div className="wp-ct-cam-mount wp-ct-cam-mount--c">
                    <span className="wp-ct-cam-mast" />
                    <span className="wp-ct-cam-body">
                      <span className="wp-ct-cam-led" />
                      <span className="wp-ct-cam-lens" />
                    </span>
                  </div>

                  {/* Left Angled Camera on Side Pole Arm */}
                  <div className="wp-ct-cam-mount wp-ct-cam-mount--l">
                    <span className="wp-ct-cam-arm" />
                    <span className="wp-ct-cam-body wp-ct-cam-body--side">
                      <span className="wp-ct-cam-lens" />
                    </span>
                  </div>

                  {/* Right Angled Camera on Side Pole Arm */}
                  <div className="wp-ct-cam-mount wp-ct-cam-mount--r">
                    <span className="wp-ct-cam-arm" />
                    <span className="wp-ct-cam-body wp-ct-cam-body--side">
                      <span className="wp-ct-cam-lens" />
                    </span>
                  </div>
                </div>

                {/* Optical Vision FOV Light Cone */}
                <div className="wp-ct-fov" />

                {/* Industrial Conveyor Belt + Support Legs */}
                <div className="wp-ct-conveyor">
                  <div className="wp-ct-belt">
                    <span className="wp-ct-rollers" />
                  </div>
                  <span className="wp-ct-leg wp-ct-leg--l" />
                  <span className="wp-ct-leg wp-ct-leg--r" />
                </div>

                {/* Moving Industrial Crates */}
                <div className="wp-ct-crate wp-ct-crate--1">
                  <InspectionCrateSvg className="wp-ct-crate-svg" emptyIdx={2} />
                </div>
                <div className="wp-ct-crate wp-ct-crate--2">
                  <InspectionCrateSvg className="wp-ct-crate-svg" emptyIdx={3} />
                </div>
                <div className="wp-ct-crate wp-ct-crate--3">
                  <InspectionCrateSvg className="wp-ct-crate-svg" />
                </div>

                {/* AI Vision Inspection Gate Centered Over Conveyor */}
                <div className="wp-ct-bbox">
                  <span className="wp-ct-corner wp-ct-corner--tl" />
                  <span className="wp-ct-corner wp-ct-corner--tr" />
                  <span className="wp-ct-corner wp-ct-corner--bl" />
                  <span className="wp-ct-corner wp-ct-corner--br" />
                  <span className="wp-ct-laser" />
                </div>
              </div>

              <div className="wp-ct-cam-foot">
                <span>14 / 14 Nodes · Cam Rig Online</span>
                <strong>32.4 FPS · 99.8%</strong>
              </div>
            </div>

            {/* Right Side: Crate Bottle Matrix (5x4) + Line Summary + Batch Verdict */}
            <div className="wp-ct-hud">
              {/* Top-Down Crate Slot Presence Matrix */}
              <div className="wp-ct-hud-card wp-ct-matrix-card">
                <div className="wp-ct-matrix-head">
                  <span className="wp-ct-hud-title">CRATE BOTTLE MATRIX · 4×5</span>
                  <span className="wp-ct-matrix-pill">18 / 20 · 2 EMPTY</span>
                </div>

                <div className="wp-ct-crate-frame">
                  <span className="wp-ct-matrix-scan" />
                  <div className="wp-ct-matrix-grid">
                    {CRATE_MATRIX_SLOTS.map((present, idx) => (
                      <div
                        key={idx}
                        className={`wp-ct-slot ${
                          present ? "wp-ct-slot--present" : "wp-ct-slot--empty"
                        }`}
                      >
                        {present ? (
                          <TopBottleCapSvg className="wp-ct-cap-svg" />
                        ) : (
                          <span className="wp-ct-empty-mark">×</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="wp-ct-matrix-legend">
                  <span className="wp-ct-leg-item">
                    <i className="wp-ct-dot wp-ct-dot--present" />
                    Present (18)
                  </span>
                  <span className="wp-ct-leg-item">
                    <i className="wp-ct-dot wp-ct-dot--empty" />
                    Empty Slot (2)
                  </span>
                </div>
              </div>

              {/* Production Line Telemetry */}
              <div className="wp-ct-hud-card wp-ct-summary-card">
                <div className="wp-ct-hud-title">
                  PRODUCTION LINE STATUS SUMMARY
                </div>
                <div className="wp-ct-hud-list">
                  <div className="wp-ct-hud-item wp-ct-hud-item--1">
                    <span>✓ Line Speed:</span>
                    <strong>20.4 m/min</strong>
                  </div>
                  <div className="wp-ct-hud-item wp-ct-hud-item--2">
                    <span>✓ Total Bottle Produced:</span>
                    <strong>28,485</strong>
                  </div>
                  <div className="wp-ct-hud-item wp-ct-hud-item--3">
                    <span>✓ Total Crate Passed:</span>
                    <strong>2,356</strong>
                  </div>
                  <div className="wp-ct-hud-item">
                    <span>✓ Cap Bottle Count:</span>
                    <strong>28,471</strong>
                  </div>
                  <div className="wp-ct-hud-item">
                    <span>✓ Non Cap Bottle Count:</span>
                    <strong>14</strong>
                  </div>
                  <div className="wp-ct-hud-item">
                    <span>✓ Accuracy of Line:</span>
                    <strong>99.9%</strong>
                  </div>
                  <div className="wp-ct-hud-item">
                    <span>✓ Empty Crate Count:</span>
                    <strong>2</strong>
                  </div>
                </div>
              </div>

              {/* Bottom Multi-Parameter Inspection + Batch Status Split */}
              <div className="wp-ct-hud-bottom">
                <div className="wp-ct-hud-card wp-ct-multi-card">
                  <div className="wp-ct-hud-title">
                    MULTI-PARAMETER INSPECTION SUMMARY
                  </div>
                  <div className="wp-ct-multi-rows">
                    <span>
                      Status: <strong>Verified</strong>
                    </span>
                    <span>
                      Count Verification: <strong>Good</strong>
                    </span>
                  </div>
                </div>

                <div className="wp-ct-batch-card">
                  <span className="wp-ct-batch-check">✓</span>
                  <div className="wp-ct-batch-txt">
                    <span>BATCH STATUS:</span>
                    <strong>PASSED</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "buzzflow":
      return (
        <div className="wp-mockup wp-mockup--buzzflow" aria-hidden="true">
          <div className="wp-bf-status">
            <span className="wp-bf-live-dot" />
            <span>n8n · LIVE TREND PIPELINE</span>
          </div>

          <div className="wp-bf-canvas">
            {/* Stage 1: All 4 Data Sources Wired Into n8n */}
            <div className="wp-bf-ingest">
              <div className="wp-bf-sources">
                <div className="wp-bf-src">
                  <svg viewBox="0 0 24 24" className="wp-bf-src-icon" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span>X.com</span>
                </div>
                <div className="wp-bf-src">
                  <svg viewBox="0 0 24 24" className="wp-bf-src-icon" fill="currentColor">
                    <path d="M21.5 8.2a2.7 2.7 0 0 0-1.9-1.9C17.9 5.8 12 5.8 12 5.8s-5.9 0-7.6.5a2.7 2.7 0 0 0-1.9 1.9C2 9.9 2 12 2 12s0 2.1.5 3.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.7 2.7 0 0 0 1.9-1.9c.5-1.7.5-3.8.5-3.8s0-2.1-.5-3.8zM10 15V9l5.2 3z" />
                  </svg>
                  <span>YouTube</span>
                </div>
                <div className="wp-bf-src">
                  <svg viewBox="0 0 24 24" className="wp-bf-src-icon" fill="currentColor">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm5.2 11.1a1.5 1.5 0 0 1-.6 1.2c-.3 1.7-2.2 3-4.6 3s-4.3-1.3-4.6-3a1.5 1.5 0 1 1 .9-2.7 5.7 5.7 0 0 1 3.4-1.2l.7-3.1 2.2.5a1 1 0 1 1-.2.8l-1.5-.3-.5 2.1a5.7 5.7 0 0 1 3.4 1.2 1.5 1.5 0 0 1 1.4 1.5z" />
                  </svg>
                  <span>Reddit</span>
                </div>
                <div className="wp-bf-src">
                  <svg viewBox="0 0 24 24" className="wp-bf-src-icon" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="16" rx="2.5" />
                    <path d="M7 9h6M7 13h10M7 17h6M16 9h1.5" />
                  </svg>
                  <span>News App</span>
                </div>
              </div>

              <div className="wp-bf-fan">
                <svg
                  className="wp-bf-fan-svg"
                  viewBox="0 0 56 120"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  {[
                    "M0 15 C 28 15, 28 60, 56 60",
                    "M0 45 C 26 45, 30 60, 56 60",
                    "M0 75 C 26 75, 30 60, 56 60",
                    "M0 105 C 28 105, 28 60, 56 60",
                  ].map((d, idx) => (
                    <g key={idx}>
                      <path
                        d={d}
                        className="wp-bf-fan-base"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d={d}
                        pathLength={100}
                        className={`wp-bf-fan-flow wp-bf-fan-flow--${idx + 1}`}
                        vectorEffect="non-scaling-stroke"
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Stage 2: n8n Core Node */}
            <div className="wp-bf-node wp-bf-node--core">
              <div className="wp-bf-node-badge">WORKFLOW</div>
              <svg viewBox="0 0 24 24" className="wp-bf-node-svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="5" cy="12" r="2.2" />
                <circle cx="12" cy="7" r="2.2" />
                <circle cx="12" cy="17" r="2.2" />
                <circle cx="19" cy="12" r="2.2" />
                <path d="M7 11l3-3M7 13l3 3M14 8l3 3M14 16l3-3" />
              </svg>
              <strong>n8n</strong>
              <span>Orchestrate</span>
            </div>

            <div className="wp-bf-wire">
              <span className="wp-bf-packet wp-bf-packet--2" />
            </div>

            {/* Stage 3: AI Digest */}
            <div className="wp-bf-node">
              <div className="wp-bf-node-badge">AI AGENT</div>
              <svg viewBox="0 0 24 24" className="wp-bf-node-svg" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z" />
                <path d="M18 15l.9 2.1 2.1.9-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z" />
              </svg>
              <strong>AI LLM</strong>
              <span className="wp-bf-scan-bar" />
            </div>

            <div className="wp-bf-wire">
              <span className="wp-bf-packet wp-bf-packet--3" />
            </div>

            {/* Stage 4: Output Sheets */}
            <div className="wp-bf-node wp-bf-node--out">
              <div className="wp-bf-node-badge">SHEETS</div>
              <svg viewBox="0 0 24 24" className="wp-bf-node-svg" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="3" width="16" height="18" rx="2.5" />
                <path d="M4 9h16M4 14h16M10 9v12" />
              </svg>
              <strong>Sync</strong>
              <span>Insights</span>
            </div>
          </div>

          <div className="wp-bf-steps">
            <span>01 Fetch</span>
            <span>02 Clean</span>
            <span>03 Analyze</span>
            <span>04 Export</span>
          </div>
        </div>
      );

    case "testio":
      return (
        <div className="wp-mockup wp-mockup--testio" aria-hidden="true">
          <div className="wp-ts-status">
            <span className="wp-bf-live-dot" />
            <span>TESTIO · AI EXAMS, INTERVIEWS &amp; ANALYTICS</span>
          </div>

          {/* Upper Panel: 4-Mode Test Creator + Prompt Builder */}
          <div className="wp-ts-creator">
            <div className="wp-ts-modes">
              <span>AI Prompt</span>
              <span>PDF Upload</span>
              <span>Manual Add</span>
              <span>Company Interview</span>
            </div>
            <div className="wp-ts-prompt">
              <span className="wp-ts-spark">✦</span>
              <span className="wp-ts-prompt-text">
                &quot;Create Maths paper · Hard level (25 Qs)&quot;
              </span>
              <span className="wp-ts-built">AI Paper Ready ✓</span>
            </div>
          </div>

          {/* Lower Split: Student Exam Marks Table & AI Improvement Analytics */}
          <div className="wp-ts-dash">
            <div className="wp-ts-card">
              <div className="wp-ts-card-head">
                <strong>All Exam Marks</strong>
                <span>5 Subjects</span>
              </div>
              <div className="wp-ts-table" role="table">
                <div className="wp-ts-tr wp-ts-thead">
                  <span>Subject</span>
                  <span>Mode</span>
                  <span>Score</span>
                </div>
                <div className="wp-ts-tr wp-ts-tr--anim">
                  <strong>Maths</strong>
                  <span className="wp-ts-mode">Hard · AI</span>
                  <span className="wp-ts-score">94/100</span>
                </div>
                <div className="wp-ts-tr wp-ts-tr--anim2">
                  <strong>Physics</strong>
                  <span className="wp-ts-mode">PDF Upload</span>
                  <span className="wp-ts-score">89/100</span>
                </div>
                <div className="wp-ts-tr wp-ts-tr--anim3">
                  <strong>Chemistry</strong>
                  <span className="wp-ts-mode">Manual Qs</span>
                  <span className="wp-ts-score">86/100</span>
                </div>
                <div className="wp-ts-tr">
                  <strong>Biology</strong>
                  <span className="wp-ts-mode">Mock Exam</span>
                  <span className="wp-ts-score">91/100</span>
                </div>
                <div className="wp-ts-tr wp-ts-tr--focus">
                  <strong>Computer Sci</strong>
                  <span className="wp-ts-mode">Tech · Test</span>
                  <span className="wp-ts-score">74/100</span>
                </div>
              </div>
            </div>

            <div className="wp-ts-card wp-ts-card--ai">
              <div className="wp-ts-card-head">
                <strong>Subject Mastery</strong>
                <span className="wp-ts-growth">+18% ↑</span>
              </div>

              {/* Centered Multi-Shade Donut Chart + Compact Tier Legend */}
              <div className="wp-ts-donut-wrap">
                <div className="wp-ts-donut-box">
                  <svg viewBox="0 0 84 84" className="wp-ts-donut-svg">
                    <circle
                      cx="42"
                      cy="42"
                      r="31"
                      className="wp-ts-donut-track"
                    />
                    {/* 90%+ (Maths 94, Bio 91) */}
                    <circle
                      cx="42"
                      cy="42"
                      r="31"
                      className="wp-ts-donut-seg wp-ts-donut-seg--strong"
                      strokeDasharray="64 195"
                      strokeDashoffset="0"
                    />
                    {/* Physics 89% */}
                    <circle
                      cx="42"
                      cy="42"
                      r="31"
                      className="wp-ts-donut-seg wp-ts-donut-seg--amber"
                      strokeDasharray="30 195"
                      strokeDashoffset="-75"
                    />
                    {/* Chemistry 86% */}
                    <circle
                      cx="42"
                      cy="42"
                      r="31"
                      className="wp-ts-donut-seg wp-ts-donut-seg--sky"
                      strokeDasharray="28 195"
                      strokeDashoffset="-116"
                    />
                    {/* Computer Sci 74% (Focus) */}
                    <circle
                      cx="42"
                      cy="42"
                      r="31"
                      className="wp-ts-donut-seg wp-ts-donut-seg--indigo"
                      strokeDasharray="28 195"
                      strokeDashoffset="-155"
                    />
                  </svg>
                  <div className="wp-ts-donut-center">
                    <strong>86.8%</strong>
                    <span>AVG</span>
                  </div>
                </div>

                <div className="wp-ts-legend">
                  <span className="wp-ts-leg-item">
                    <i className="wp-ts-dot wp-ts-dot--strong" />
                    90%+
                  </span>
                  <span className="wp-ts-leg-item">
                    <i className="wp-ts-dot wp-ts-dot--amber" />
                    Phys 89%
                  </span>
                  <span className="wp-ts-leg-item">
                    <i className="wp-ts-dot wp-ts-dot--sky" />
                    Chem 86%
                  </span>
                  <span className="wp-ts-leg-item">
                    <i className="wp-ts-dot wp-ts-dot--indigo" />
                    CS 74%
                  </span>
                </div>
              </div>

              <div className="wp-ts-suggest">
                <span className="wp-ts-suggest-tag">
                  Focus: Computer Sci (74%)
                </span>
                <p className="wp-ts-tip">
                  AI Tip: Practice DSA &amp; OOP questions to boost Tech score
                  to 90%+.
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case "opticid":
      return (
        <div className="wp-mockup wp-mockup--opticid" aria-hidden="true">
          <div className="wp-oc-status">
            <span className="wp-bf-live-dot" />
            <span>OPTICID · CROSS-CAMERA RE-ID</span>
          </div>

          <OpticIdStoreCanvas />
        </div>
      );

    case "mlsuite":
    default:
      return (
        <div className="wp-mockup wp-mockup--ml" aria-hidden="true">
          <div className="wp-mg-status">
            <span className="wp-bf-live-dot" />
            <span>MAILGUARD AI · EMAIL THREAT CLASSIFIER</span>
          </div>

          <div className="wp-mg-layout">
            {/* Left Side: Google Mail (Gmail) Style Inbox & Spam Filter Stream */}
            <div className="wp-mg-inbox">
              {/* Top Gmail Pill Search Bar */}
              <div className="wp-mg-gmail-search">
                <span className="wp-mg-menu-ic" aria-hidden="true">
                  <i />
                </span>
                <span className="wp-mg-search-txt">Search in mail</span>
                <span className="wp-mg-user-dot">A</span>
              </div>

              {/* Gmail Category Tabs */}
              <div className="wp-mg-tabs">
                <span className="is-active">Primary</span>
                <span>Promotions</span>
                <span className="wp-mg-tab-spam">
                  Spam <b>2</b>
                </span>
              </div>

              {/* Dense Hairline-Separated Gmail Message Rows */}
              <div className="wp-mg-mail-list">
                <div className="wp-mg-mail wp-mg-mail--1">
                  <span className="wp-mg-avatar wp-mg-avatar--safe">A</span>
                  <div className="wp-mg-mail-body">
                    <div className="wp-mg-mail-top">
                      <span className="wp-mg-sender">Acme Corp HR</span>
                      <span className="wp-mg-badge wp-mg-badge--safe">
                        Inbox · 99%
                      </span>
                      <span className="wp-mg-time">10:24 AM</span>
                    </div>
                    <div className="wp-mg-subject">
                      Q3 Engineering Interview Schedule
                    </div>
                    <div className="wp-mg-snippet">
                      Confirmed slot for Tuesday 10:30 AM · DKIM verified
                    </div>
                  </div>
                </div>

                <div className="wp-mg-mail wp-mg-mail--2 wp-mg-mail--flagged">
                  <span className="wp-mg-avatar wp-mg-avatar--spam">W</span>
                  <div className="wp-mg-mail-body">
                    <div className="wp-mg-mail-top">
                      <span className="wp-mg-sender">win-prize.xyz</span>
                      <span className="wp-mg-badge wp-mg-badge--spam">
                        Spam · 98%
                      </span>
                      <span className="wp-mg-time">10:21 AM</span>
                    </div>
                    <div className="wp-mg-subject">
                      Claim your $5,000 bonus voucher now!
                    </div>
                    <div className="wp-mg-snippet">
                      Quarantined: flagged <em>$5,000</em> &amp; <em>.xyz</em> lure
                    </div>
                  </div>
                </div>

                <div className="wp-mg-mail wp-mg-mail--3 wp-mg-mail--flagged">
                  <span className="wp-mg-avatar wp-mg-avatar--spam">P</span>
                  <div className="wp-mg-mail-body">
                    <div className="wp-mg-mail-top">
                      <span className="wp-mg-sender">pay-alert.co</span>
                      <span className="wp-mg-badge wp-mg-badge--spam">
                        Phishing · 96%
                      </span>
                      <span className="wp-mg-time">9:58 AM</span>
                    </div>
                    <div className="wp-mg-subject">
                      Urgent: Reset bank password immediately
                    </div>
                    <div className="wp-mg-snippet">
                      Blocked: spoofed sender domain &amp; <em>Urgent</em> prompt
                    </div>
                  </div>
                </div>

                <div className="wp-mg-mail wp-mg-mail--4">
                  <span className="wp-mg-avatar wp-mg-avatar--safe">G</span>
                  <div className="wp-mg-mail-body">
                    <div className="wp-mg-mail-top">
                      <span className="wp-mg-sender">GitHub Actions</span>
                      <span className="wp-mg-badge wp-mg-badge--safe">
                        Inbox · 99%
                      </span>
                      <span className="wp-mg-time">9:40 AM</span>
                    </div>
                    <div className="wp-mg-subject">
                      [Portfolio] Production Build Checks Passed
                    </div>
                    <div className="wp-mg-snippet">
                      Verified signed SPF + workflow status digest
                    </div>
                  </div>
                </div>

                <div className="wp-mg-mail wp-mg-mail--5">
                  <span className="wp-mg-avatar wp-mg-avatar--safe">N</span>
                  <div className="wp-mg-mail-body">
                    <div className="wp-mg-mail-top">
                      <span className="wp-mg-sender">Notion Team</span>
                      <span className="wp-mg-badge wp-mg-badge--safe">
                        Inbox · 98%
                      </span>
                      <span className="wp-mg-time">9:12 AM</span>
                    </div>
                    <div className="wp-mg-subject">
                      Weekly ML Sprint Notes Updated
                    </div>
                    <div className="wp-mg-snippet">
                      Ashish mentioned in CodeLens &amp; Crate Tracker doc
                    </div>
                  </div>
                </div>
              </div>

              <div className="wp-mg-inbox-foot">
                <span>Gmail Filter Engine · 1,740 Scanned</span>
                <strong>&lt;12ms / email</strong>
              </div>
            </div>

            {/* Right Side: Labeled 2x2 Confusion Matrix + Precision/Recall + Threshold */}
            <div className="wp-mg-engine">
              {/* Labeled ML Confusion Matrix Heatmap */}
              <div className="wp-mg-card wp-mg-cm-card">
                <div className="wp-mg-card-head">
                  <span className="wp-mg-label">CONFUSION MATRIX</span>
                  <span className="wp-mg-f1-pill">F1: 95.0%</span>
                </div>

                <div className="wp-mg-cm-table">
                  <span className="wp-mg-cm-corner" />
                  <span className="wp-mg-cm-col">Pred: Inbox</span>
                  <span className="wp-mg-cm-col">Pred: Spam</span>

                  <span className="wp-mg-cm-row">Act: Inbox</span>
                  <div className="wp-mg-mcell wp-mg-mcell--tn">
                    <div className="wp-mg-mcell-top">
                      <span>TN · SAFE</span>
                      <em>99.2%</em>
                    </div>
                    <strong>1,416</strong>
                    <div className="wp-mg-mcell-bar">
                      <i style={{ width: "96%" }} />
                    </div>
                  </div>
                  <div className="wp-mg-mcell wp-mg-mcell--fp">
                    <div className="wp-mg-mcell-top">
                      <span>FP · ALARM</span>
                      <em>0.8%</em>
                    </div>
                    <strong>12</strong>
                    <div className="wp-mg-mcell-bar">
                      <i style={{ width: "12%" }} />
                    </div>
                  </div>

                  <span className="wp-mg-cm-row">Act: Spam</span>
                  <div className="wp-mg-mcell wp-mg-mcell--fn">
                    <div className="wp-mg-mcell-top">
                      <span>FN · MISS</span>
                      <em>1.3%</em>
                    </div>
                    <strong>4</strong>
                    <div className="wp-mg-mcell-bar">
                      <i style={{ width: "8%" }} />
                    </div>
                  </div>
                  <div className="wp-mg-mcell wp-mg-mcell--tp">
                    <div className="wp-mg-mcell-top">
                      <span>TP · SPAM ✓</span>
                      <em>98.7%</em>
                    </div>
                    <strong>308</strong>
                    <div className="wp-mg-mcell-bar">
                      <i style={{ width: "94%" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Precision, Recall & Threshold Slider */}
              <div className="wp-mg-card wp-mg-metrics-card">
                <div className="wp-mg-bar-row">
                  <div className="wp-mg-bar-meta">
                    <span>Precision (Inbox Guard)</span>
                    <strong>96.2%</strong>
                  </div>
                  <div className="wp-mg-meter-track">
                    <span className="wp-mg-meter-fill wp-mg-meter-fill--sky" />
                  </div>
                </div>

                <div className="wp-mg-bar-row">
                  <div className="wp-mg-bar-meta">
                    <span>Recall (Spam Caught)</span>
                    <strong>98.7%</strong>
                  </div>
                  <div className="wp-mg-meter-track">
                    <span className="wp-mg-meter-fill" />
                  </div>
                </div>

                <div className="wp-mg-thresh">
                  <span>Threshold</span>
                  <div className="wp-mg-slider">
                    <i />
                  </div>
                  <strong>0.85</strong>
                </div>
              </div>

              {/* Model Accuracy Shield Banner */}
              <div className="wp-mg-verdict">
                <span className="wp-mg-shield" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.2 12.2l1.9 1.9 3.8-4.1"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="wp-mg-verdict-txt">
                  <span>SCIKIT-LEARN NLP FILTER:</span>
                  <strong>95.0% VERIFIED</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "codelens":
      return (
        <div className="wp-mockup wp-mockup--codelens" aria-hidden="true">
          <div className="wp-cl-status">
            <span className="wp-bf-live-dot" />
            <span>CODELENS.AI · PYTHON REVIEW PIPELINE</span>
          </div>

          <div className="wp-cl-app">
            {/* Compact Sidebar matching CodeLens.ai IDE Shell */}
            <aside className="wp-cl-sidebar">
              <div className="wp-cl-brand">
                <span className="wp-cl-logo">&gt;_</span>
                <div className="wp-cl-brand-txt">
                  <strong>CodeLens.ai</strong>
                  <span>code review agent</span>
                </div>
              </div>

              <div className="wp-cl-nav">
                <span className="wp-cl-nav-item">&gt;_ Overview</span>
                <span className="wp-cl-nav-item is-active">+ New Review</span>
                <span className="wp-cl-nav-item">History</span>
              </div>

              <div className="wp-cl-side-foot">
                <span className="wp-bf-live-dot" />
                <span>ready</span>
              </div>
            </aside>

            {/* Main Diff & Validation Workspace */}
            <div className="wp-cl-main">
              <div className="wp-cl-cases">
                <div className="wp-cl-case wp-cl-case--1">
                  <div className="wp-cl-case-head">
                    <span>SQL Injection &amp; RCE</span>
                    <em className="wp-cl-sev">Critical</em>
                  </div>
                  <code>target: user_service.py</code>
                </div>

                <div className="wp-cl-case wp-cl-case--2">
                  <div className="wp-cl-case-head">
                    <span>Calculation Bug</span>
                    <em className="wp-cl-sev wp-cl-sev--muted">Logic</em>
                  </div>
                  <code>target: calculator.py</code>
                </div>

                <div className="wp-cl-case wp-cl-case--3">
                  <div className="wp-cl-case-head">
                    <span>Boundary Tests</span>
                    <em className="wp-cl-sev wp-cl-sev--muted">Coverage</em>
                  </div>
                  <code>target: math_utils.py</code>
                </div>
              </div>

              {/* Unified Diff Code Inspector with Inline AI Finding */}
              <div className="wp-cl-editor">
                <div className="wp-cl-editor-top">
                  <span>user_service.py · @@ -10,8 +10,8 @@</span>
                  <span className="wp-cl-val-pill">Rule + AI Validated</span>
                </div>

                <div className="wp-cl-code">
                  <div className="wp-cl-line wp-cl-line--ctx">
                    <i>10</i>
                    <b> </b>
                    <code>
                      <em className="wp-cl-kw">def</em>{" "}
                      <em className="wp-cl-fn">fetch_orders</em>(db, user_id: str, limit: int = 20):
                    </code>
                  </div>

                  <div className="wp-cl-line wp-cl-line--ctx">
                    <i>11</i>
                    <b> </b>
                    <code>
                      &nbsp;&nbsp;&nbsp;&nbsp;cur = db.cursor()
                    </code>
                  </div>

                  <div className="wp-cl-line wp-cl-line--ctx">
                    <i>12</i>
                    <b> </b>
                    <code>
                      &nbsp;&nbsp;&nbsp;&nbsp;<em className="wp-cl-kw">if not</em> user_id:
                    </code>
                  </div>

                  <div className="wp-cl-line wp-cl-line--ctx">
                    <i>13</i>
                    <b> </b>
                    <code>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<em className="wp-cl-kw">return</em> []
                    </code>
                  </div>

                  <div className="wp-cl-line wp-cl-line--warn">
                    <i>14</i>
                    <b>-</b>
                    <code>
                      &nbsp;&nbsp;&nbsp;&nbsp;q = f<em className="wp-cl-str">&quot;SELECT * FROM orders WHERE id=&#123;user_id&#125;&quot;</em>
                    </code>
                    <span className="wp-cl-tag">SQLi Error</span>
                  </div>

                  {/* Inline AI Diagnostic Card anchored cleanly under line 14 */}
                  <div className="wp-cl-finding">
                    <div className="wp-cl-finding-head">
                      <span>✦ AI Review Finding · CWE-89</span>
                      <strong>Confirmed Bug · 0 False Positives</strong>
                    </div>
                    <p>
                      Raw f-string SQL interpolation flagged. Replace with
                      parameterized cursor binding.
                    </p>
                  </div>

                  <div className="wp-cl-line wp-cl-line--pass">
                    <i>15</i>
                    <b>+</b>
                    <code>
                      &nbsp;&nbsp;&nbsp;&nbsp;cur.execute(<em className="wp-cl-str">&quot;SELECT * FROM orders WHERE id=%s&quot;</em>, (user_id,))
                    </code>
                    <span className="wp-cl-tag wp-cl-tag--ok">Safe ✓</span>
                  </div>

                  <div className="wp-cl-line wp-cl-line--ctx">
                    <i>16</i>
                    <b> </b>
                    <code>
                      &nbsp;&nbsp;&nbsp;&nbsp;rows = cur.fetchmany(limit)
                    </code>
                  </div>

                  <div className="wp-cl-line wp-cl-line--ctx">
                    <i>17</i>
                    <b> </b>
                    <code>
                      &nbsp;&nbsp;&nbsp;&nbsp;<em className="wp-cl-kw">return</em> &#123;<em className="wp-cl-str">&quot;orders&quot;</em>: rows, <em className="wp-cl-str">&quot;count&quot;</em>: len(rows)&#125;
                    </code>
                  </div>
                </div>
              </div>

              {/* Validation Result Bar + Analyze Action */}
              <div className="wp-cl-foot">
                <div className="wp-cl-fp-pill">
                  <span>SQL False Positives:</span>
                  <strong>10 → 0</strong>
                </div>
                <span className="wp-cl-run-btn">▶ Analyze Code</span>
              </div>
            </div>
          </div>
        </div>
      );
  }
}
