import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type CapabilityVisualKey =
  | "software"
  | "agents"
  | "ml"
  | "apps"
  | "rag"
  | "edge";

function sampleCubicBezier(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  steps = 8
): { cx: number[]; cy: number[] } {
  // Oversample first and resample by cumulative arc length for constant dot speed
  const dense = Math.max(steps * 6, 72);
  const rawX: number[] = [];
  const rawY: number[] = [];
  const cumLen: number[] = [0];

  for (let i = 0; i <= dense; i++) {
    const t = i / dense;
    const u = 1 - t;
    const uu = u * u;
    const tt = t * t;
    const x =
      uu * u * p0[0] +
      3 * uu * t * p1[0] +
      3 * u * tt * p2[0] +
      tt * t * p3[0];
    const y =
      uu * u * p0[1] +
      3 * uu * t * p1[1] +
      3 * u * tt * p2[1] +
      tt * t * p3[1];
    rawX.push(x);
    rawY.push(y);
    if (i > 0) {
      cumLen.push(
        cumLen[i - 1] + Math.hypot(x - rawX[i - 1], y - rawY[i - 1])
      );
    }
  }

  const totalLen = cumLen[cumLen.length - 1] || 1;
  const cx: number[] = [];
  const cy: number[] = [];
  let cursor = 0;

  for (let k = 0; k <= steps; k++) {
    const target = (k / steps) * totalLen;
    while (cursor < dense - 1 && cumLen[cursor + 1] < target) {
      cursor++;
    }
    const segLen = cumLen[cursor + 1] - cumLen[cursor];
    const frac = segLen > 1e-6 ? (target - cumLen[cursor]) / segLen : 0;
    const x = rawX[cursor] + (rawX[cursor + 1] - rawX[cursor]) * frac;
    const y = rawY[cursor] + (rawY[cursor + 1] - rawY[cursor]) * frac;
    cx.push(Number(x.toFixed(1)));
    cy.push(Number(y.toFixed(1)));
  }

  return { cx, cy };
}

function samplePolylineSmooth(
  pts: ReadonlyArray<{ x: number; y: number }>,
  steps = 28
): { cx: number[]; cy: number[] } {
  if (pts.length === 0) return { cx: [], cy: [] };
  if (pts.length === 1) return { cx: [pts[0].x], cy: [pts[0].y] };

  const cumLen = [0];
  for (let i = 1; i < pts.length; i++) {
    cumLen.push(
      cumLen[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
    );
  }
  const totalLen = cumLen[cumLen.length - 1] || 1;
  const cx: number[] = [];
  const cy: number[] = [];
  let seg = 0;

  for (let k = 0; k <= steps; k++) {
    const target = (k / steps) * totalLen;
    while (seg < pts.length - 2 && cumLen[seg + 1] < target) {
      seg++;
    }
    const segLen = cumLen[seg + 1] - cumLen[seg];
    const frac = segLen > 1e-6 ? (target - cumLen[seg]) / segLen : 0;
    cx.push(Number((pts[seg].x + (pts[seg + 1].x - pts[seg].x) * frac).toFixed(1)));
    cy.push(Number((pts[seg].y + (pts[seg + 1].y - pts[seg].y) * frac).toFixed(1)));
  }

  return { cx, cy };
}

/* ── 01: Code Editor (Continuous Typing Pulse) + Right Preview Card Reveal & Circular Progress Check ── */
const CodeWorkspaceVisual = () => {
  const reduced = useReducedMotion();
  const previewCycle = {
    duration: 5.6,
    repeat: Infinity,
    ease: "easeInOut" as const,
  };

  const codeLines = [
    { w: "34%", indent: 0, cls: "wid-code-bar--accent" },
    { w: "52%", indent: 11, cls: "" },
    { w: "38%", indent: 11, cls: "wid-code-bar--accent-soft" },
    { w: "46%", indent: 22, cls: "wid-code-bar--soft" },
    { w: "26%", indent: 22, cls: "wid-code-bar--coral" },
    { w: "44%", indent: 11, cls: "" },
    { w: "22%", indent: 0, cls: "wid-code-bar--accent", caret: true },
  ];

  const miniCards = [
    { cls: "wid-skel--accent", times: [0, 0.2, 0.34, 0.84, 0.94, 1] },
    { cls: "wid-skel--soft-accent", times: [0, 0.28, 0.42, 0.84, 0.94, 1] },
  ];

  return (
    <div className="wid-visual-center">
      <div className="wid-ide-window">
        <div className="wid-ide-bar">
          <div className="wid-ide-dots" aria-hidden="true">
            <span className="wid-dot wid-dot--accent" />
            <span className="wid-dot" />
            <span className="wid-dot" />
          </div>
          <div className="wid-ide-address">
            <span className="wid-ide-address-dot" />
            <motion.span
              className="wid-ide-address-bar"
              style={{ transformOrigin: "left center" }}
              animate={
                reduced
                  ? undefined
                  : { scaleX: [0.35, 1, 1, 0.35, 0.35] }
              }
              transition={{
                ...previewCycle,
                times: [0, 0.56, 0.84, 0.94, 1],
              }}
            />
          </div>
        </div>

        <div className="wid-ide-body">
          {/* Left Code Pane: Original Continuous Gentle Pulse + Blinking Caret */}
          <div className="wid-ide-pane wid-ide-pane--code">
            {codeLines.map((line, i) => (
              <div key={i} className="wid-code-row">
                <span className="wid-code-num">{i + 1}</span>
                <motion.span
                  className={`wid-code-bar${line.cls ? ` ${line.cls}` : ""}`}
                  style={{
                    width: line.w,
                    marginLeft: line.indent,
                    transformOrigin: "left center",
                  }}
                  animate={
                    reduced
                      ? undefined
                      : {
                          scaleX: [0.84, 1, 0.84],
                          opacity: [0.72, 1, 0.72],
                        }
                  }
                  transition={{
                    duration: 2.3 + i * 0.2,
                    delay: i * 0.18,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                {line.caret && (
                  <motion.span
                    className="wid-code-cursor"
                    animate={reduced ? undefined : { opacity: [1, 0.12, 1] }}
                    transition={{ duration: 0.95, repeat: Infinity }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Right Live Preview Pane: Framer Card-by-Card Reveal + Circular Ring Progress Checkmark */}
          <div className="wid-ide-pane wid-ide-pane--preview">
            {/* 1. Top Peach Hero Card */}
            <motion.div
              className="wid-preview-hero"
              initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
              animate={
                reduced
                  ? { opacity: 1, y: 0 }
                  : {
                      opacity: [0, 0, 1, 1, 0, 0],
                      y: [8, 8, 0, 0, 5, 8],
                      scale: [0.96, 0.96, 1, 1, 0.96, 0.96],
                    }
              }
              transition={{
                ...previewCycle,
                times: [0, 0.08, 0.22, 0.84, 0.94, 1],
              }}
            >
              <div className="wid-preview-lines">
                <span className="wid-skel wid-skel--dark" style={{ width: "68%" }} />
                <span className="wid-skel wid-skel--hero-sub" style={{ width: "44%" }} />
              </div>
              <span className="wid-preview-badge" />
            </motion.div>

            {/* 2 & 3. Two Middle Feature Cards */}
            <div className="wid-preview-cards">
              {miniCards.map((mc, idx) => (
                <motion.div
                  key={idx}
                  className="wid-mini-card"
                  initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8, scale: 0.95 }}
                  animate={
                    reduced
                      ? { opacity: 1, y: 0 }
                      : {
                          opacity: [0, 0, 1, 1, 0, 0],
                          y: [8, 8, 0, 0, 5, 8],
                          scale: [0.95, 0.95, 1, 1, 0.95, 0.95],
                        }
                  }
                  transition={{
                    ...previewCycle,
                    times: mc.times,
                  }}
                >
                  <span className={`wid-skel ${mc.cls}`} style={{ width: "42%" }} />
                </motion.div>
              ))}
            </div>

            {/* 4 & 5. Footer Pill + Single Clean Circular Progress Ring Checkmark */}
            <div className="wid-preview-bottom">
              <motion.div
                className="wid-preview-footer-pill"
                initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                animate={
                  reduced
                    ? { opacity: 1, y: 0 }
                    : {
                        opacity: [0, 0, 1, 1, 0, 0],
                        y: [6, 6, 0, 0, 4, 6],
                      }
                }
                transition={{
                  ...previewCycle,
                  times: [0, 0.36, 0.48, 0.84, 0.94, 1],
                }}
              />

              <div className="wid-check-fab">
                <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <circle
                    cx="14"
                    cy="14"
                    r="11.5"
                    stroke="var(--wid-line-muted)"
                    strokeWidth="1.9"
                  />
                  <motion.circle
                    cx="14"
                    cy="14"
                    r="11.5"
                    stroke="var(--accentColor, #F97316)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    transform="rotate(-90 14 14)"
                    initial={reduced ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
                    animate={
                      reduced
                        ? { pathLength: 1, opacity: 1 }
                        : {
                            pathLength: [0, 0, 1, 1, 0, 0],
                            opacity: [0, 0, 1, 1, 0, 0],
                          }
                    }
                    transition={{
                      ...previewCycle,
                      times: [0, 0.42, 0.62, 0.84, 0.94, 1],
                    }}
                  />
                  <motion.path
                    d="M 9.6 14.3 L 12.6 17.3 L 18.6 11.1"
                    stroke="var(--wid-ink)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reduced ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
                    animate={
                      reduced
                        ? { pathLength: 1, opacity: 1 }
                        : {
                            pathLength: [0, 0, 1, 1, 0, 0],
                            opacity: [0, 0, 1, 1, 0, 0],
                          }
                    }
                    transition={{
                      ...previewCycle,
                      times: [0, 0.56, 0.67, 0.84, 0.94, 1],
                    }}
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── 02: AI Agents Multi-Layer Neural Graph + Rich, Smooth, Calm Multi-Lane Dot Flow ── */
const NeuralAgentVisual = () => {
  const reduced = useReducedMotion();
  const layers: Array<Array<{ x: number; y: number; active?: boolean }>> = [
    [
      { x: 46, y: 52 },
      { x: 46, y: 103 },
      { x: 46, y: 154, active: true },
    ],
    [
      { x: 142, y: 28, active: true },
      { x: 142, y: 78, active: true },
      { x: 142, y: 128 },
      { x: 142, y: 178 },
    ],
    [
      { x: 240, y: 28, active: true },
      { x: 240, y: 78, active: true },
      { x: 240, y: 128, active: true },
      { x: 240, y: 178, active: true },
    ],
    [
      { x: 334, y: 72 },
      { x: 334, y: 134 },
    ],
  ];

  const neuralSteps = 28;
  const rawRoutes = [
    { pts: [layers[0][0], layers[1][0], layers[2][1], layers[3][0]], dur: 4.1, delay: 0, r: 2.9 },
    { pts: [layers[0][1], layers[1][1], layers[2][0], layers[3][0]], dur: 3.9, delay: 0.4, r: 2.6 },
    { pts: [layers[0][2], layers[1][3], layers[2][2], layers[3][1]], dur: 4.3, delay: 0.8, r: 2.9 },
    { pts: [layers[0][1], layers[1][2], layers[2][3], layers[3][1]], dur: 4.0, delay: 1.2, r: 2.6 },
    { pts: [layers[0][0], layers[1][1], layers[2][2], layers[3][0]], dur: 4.2, delay: 1.6, r: 2.9 },
    { pts: [layers[0][2], layers[1][1], layers[2][1], layers[3][1]], dur: 4.1, delay: 2.0, r: 2.6 },
    { pts: [layers[0][1], layers[1][0], layers[2][0], layers[3][0]], dur: 3.95, delay: 2.4, r: 2.9 },
    { pts: [layers[0][2], layers[1][2], layers[2][1], layers[3][1]], dur: 4.25, delay: 2.8, r: 2.6 },
    { pts: [layers[0][0], layers[1][3], layers[2][2], layers[3][1]], dur: 4.35, delay: 3.2, r: 2.9 },
    { pts: [layers[0][2], layers[1][0], layers[2][2], layers[3][0]], dur: 4.15, delay: 3.6, r: 2.6 },
    { pts: [layers[0][1], layers[1][2], layers[2][0], layers[3][1]], dur: 4.05, delay: 3.95, r: 2.8 },
  ];

  const flows = rawRoutes.map((route) => ({
    ...route,
    path: samplePolylineSmooth(route.pts, neuralSteps),
  }));

  const flowFade = Array.from({ length: neuralSteps + 1 }, (_, idx) => {
    if (idx === 0 || idx === neuralSteps) return 0;
    if (idx === 1 || idx === neuralSteps - 1) return 0.4;
    if (idx === 2 || idx === neuralSteps - 2) return 0.88;
    return 1;
  });

  return (
    <div className="wid-visual-center">
      <div className="wid-svg-wrap">
        <motion.div
          className="wid-float-chip wid-float-chip--top-right"
          animate={reduced ? undefined : { y: [-2, 2.5, -2] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="wid-chip-dot" />
          <span>agent.run()</span>
        </motion.div>

        <svg className="wid-svg" viewBox="0 0 380 206" fill="none" aria-hidden="true">
          {/* Synaptic connections */}
          {layers.slice(0, -1).map((layer, lIdx) =>
            layer.map((src, sIdx) =>
              layers[lIdx + 1].map((dst, dIdx) => (
                <line
                  key={`e-${lIdx}-${sIdx}-${dIdx}`}
                  x1={src.x}
                  y1={src.y}
                  x2={dst.x}
                  y2={dst.y}
                  stroke="var(--wid-line-muted)"
                  strokeWidth="1"
                />
              ))
            )
          )}

          {/* Smooth Uniform-Speed Travelling Orange Signal Packets */}
          {!reduced &&
            flows.map((flow, idx) => (
              <motion.circle
                key={`pulse-${idx}`}
                r={flow.r}
                fill="var(--accentColor, #F97316)"
                animate={{
                  cx: flow.path.cx,
                  cy: flow.path.cy,
                  opacity: flowFade,
                }}
                transition={{
                  duration: flow.dur,
                  delay: flow.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}

          {/* Concentric Pulsing Halos & Warm-Core Ring Nodes */}
          {layers.flat().map((node, i) => (
            <g key={`n-${i}`}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                fill="var(--wid-accent-tint)"
                animate={
                  reduced
                    ? { r: node.active ? 22 : 12, opacity: node.active ? 0.6 : 0.2 }
                    : {
                        r: node.active ? [17, 25, 17] : [10, 15, 10],
                        opacity: node.active ? [0.48, 0.9, 0.48] : [0.14, 0.36, 0.14],
                      }
                }
                transition={{
                  duration: 2.6,
                  delay: (i % 5) * 0.32,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r="7.4"
                fill="var(--wid-node-fill)"
                stroke="var(--accentColor, #F97316)"
                strokeWidth="1.7"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r="3.6"
                fill="var(--wid-neural-core)"
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

/* ── 03: Machine Learning Histogram, Permanent Gradient Area & Left-to-Right Grow/Shrink Wave ── */
const MLForecastVisual = () => {
  const reduced = useReducedMotion();
  const barSpecs = [
    { full: 34, min: 10 },
    { full: 21, min: 4 },
    { full: 43, min: 7 },
    { full: 27, min: 5 },
    { full: 52, min: 8 },
    { full: 38, min: 5 },
    { full: 64, min: 11 },
    { full: 54, min: 10 },
    { full: 68, min: 13 },
    { full: 76, min: 18 },
  ];
  const baseY = 166;
  const barWidth = 14;
  const barGap = 14;
  const chartCycle = {
    duration: 4.6,
    repeat: Infinity,
    ease: "easeInOut" as const,
  };

  return (
    <div className="wid-visual-center">
      <div className="wid-svg-wrap">
        <motion.div
          className="wid-float-chip wid-float-chip--forecast"
          animate={reduced ? undefined : { y: [-2, 2, -2] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="13" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
            <path
              d="M1 8.5L5.2 4.5L8.2 6.8L13 1.5"
              stroke="var(--accentColor, #F97316)"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Precision 98.4% ↑</span>
        </motion.div>

        <svg className="wid-svg" viewBox="0 0 326 184" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="widMlArea" x1="42" y1="158" x2="294" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--accentColor, #F97316)" stopOpacity="0.035" />
              <stop offset="48%" stopColor="var(--accentColor, #F97316)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--accentColor, #F97316)" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="widMlPeakBar" x1="0" y1="90" x2="0" y2="166" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--accentColor, #F97316)" stopOpacity="0.54" />
              <stop offset="100%" stopColor="var(--accentColor, #F97316)" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          {/* Dotted chart gridlines */}
          {[66, 94, 122, 150].map((yPos) => (
            <line
              key={yPos}
              x1="22"
              y1={yPos}
              x2="306"
              y2={yPos}
              stroke="var(--wid-line-muted)"
              strokeWidth="0.9"
              strokeDasharray="1.8 3.2"
              opacity="0.32"
            />
          ))}

          {/* Persistent soft diagonal peach shaded forecast region */}
          <path
            d="M 28 136 C 84 130, 156 118, 203 86 C 238 62, 266 51, 294 42 L 294 166 L 28 166 Z"
            fill="url(#widMlArea)"
          />

          {/* 10 Rounded Bars: animate height & y directly so rounded corners stay crisp at low stub heights */}
          {barSpecs.map((spec, i) => {
            const x = 28 + i * (barWidth + barGap);
            const yFull = baseY - spec.full;
            const yMin = baseY - spec.min;
            const isPeak = i === barSpecs.length - 1;
            const tGrowStart = 0.02 + i * 0.03;
            const tGrowEnd = tGrowStart + 0.16;
            const tShrinkStart = 0.56 + i * 0.028;
            const tShrinkEnd = tShrinkStart + 0.16;

            return (
              <motion.rect
                key={i}
                x={x}
                width={barWidth}
                rx="3.5"
                fill={isPeak ? "url(#widMlPeakBar)" : "var(--wid-bar-muted)"}
                initial={
                  reduced
                    ? { y: yFull, height: spec.full }
                    : { y: yMin, height: spec.min }
                }
                animate={
                  reduced
                    ? { y: yFull, height: spec.full }
                    : {
                        y: [yMin, yMin, yFull, yFull, yMin, yMin],
                        height: [spec.min, spec.min, spec.full, spec.full, spec.min, spec.min],
                      }
                }
                transition={{
                  ...chartCycle,
                  times: [0, tGrowStart, tGrowEnd, tShrinkStart, tShrinkEnd, 1],
                }}
              />
            );
          })}

          {/* Ascending Orange Forecast Line: draws left-to-right with grow wave, erases left-to-right with shrink wave */}
          <motion.path
            d="M 28 136 C 84 130, 156 118, 203 86 C 238 62, 266 51, 294 42"
            stroke="var(--accentColor, #F97316)"
            strokeWidth="2.15"
            strokeLinecap="round"
            initial={
              reduced
                ? { pathLength: 1, pathOffset: 0, opacity: 1 }
                : { pathLength: 0, pathOffset: 0, opacity: 0.95 }
            }
            animate={
              reduced
                ? { pathLength: 1, pathOffset: 0, opacity: 1 }
                : {
                    pathLength: [0, 0, 1, 1, 0, 0],
                    pathOffset: [0, 0, 0, 0, 1, 1],
                    opacity: [0.95, 1, 1, 1, 0.9, 0],
                  }
            }
            transition={{
              ...chartCycle,
              times: [0, 0.02, 0.45, 0.56, 0.94, 1],
            }}
          />

          {/* Subtle Left Start Origin Dot */}
          <circle
            cx="28"
            cy="136"
            r="1.9"
            fill="var(--accentColor, #F97316)"
          />

          {/* Solid Orange Milestone Anchors + White Ring + Gentle Ambient Halos Along Ridge */}
          {[
            { x: 118.9, y: 120.8, delay: 0 },
            { x: 203, y: 86, delay: 0.55 },
            { x: 294, y: 42, delay: 1.1 },
          ].map((pt, idx) => (
            <g key={idx}>
              <motion.circle
                cx={pt.x}
                cy={pt.y}
                fill="var(--wid-accent-tint)"
                animate={
                  reduced
                    ? { r: 10, opacity: 0.72 }
                    : { r: [8.5, 13, 8.5], opacity: [0.45, 0.92, 0.45] }
                }
                transition={{
                  duration: 2.4,
                  delay: pt.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r="3.2"
                fill="var(--accentColor, #F97316)"
                stroke="var(--wid-node-fill)"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

/* ── 04: Web & Mobile Platform with Authentic iPhone Top Notification & Synced Scroll ── */
const AppPlatformVisual = () => {
  const reduced = useReducedMotion();
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setShowToast((prev) => !prev);
    }, 3300);
    return () => window.clearInterval(id);
  }, [reduced]);

  const feedItems = [
    { w1: "72%", w2: "46%", accent: true },
    { w1: "84%", w2: "56%", accent: false },
    { w1: "64%", w2: "42%", accent: true },
    { w1: "78%", w2: "50%", accent: false },
    { w1: "70%", w2: "48%", accent: true },
    { w1: "82%", w2: "54%", accent: false },
    { w1: "74%", w2: "46%", accent: true },
  ];

  const isNotified = !reduced && showToast;

  return (
    <div className="wid-visual-center">
      <div className="wid-app-stage">
        {/* Left Animated Switch Toggle Synced With Phone Notification State */}
        <motion.div
          className="wid-app-toggle"
          animate={reduced ? undefined : { y: [-2, 2.5, -2] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="wid-toggle-track">
            <motion.span
              className="wid-toggle-dot"
              animate={{ x: isNotified ? 0 : 11 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            />
          </span>
          <span className="wid-skel wid-skel--dark" style={{ width: "16px" }} />
        </motion.div>

        {/* Smartphone Frame with Recessed Screen & Dynamic Notch */}
        <div className="wid-phone-frame">
          <div className="wid-phone-screen">
            <div className="wid-phone-notch" aria-hidden="true" />

            {/* iPhone-Style Push Notification: Drops Down From Top, Stays Visible, Retracts Cleanly Into Top */}
            <motion.div
              className="wid-phone-toast"
              style={{ transformOrigin: "center top" }}
              initial={false}
              animate={
                reduced
                  ? { y: 0, scale: 1, opacity: 1 }
                  : isNotified
                    ? { y: 0, scale: 1, opacity: 1 }
                    : { y: -36, scale: 0.88, opacity: 0 }
              }
              transition={
                isNotified
                  ? { type: "spring", stiffness: 260, damping: 25, mass: 0.95 }
                  : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <span className="wid-phone-status-dot" />
              <span className="wid-phone-header-lines">
                <span className="wid-skel wid-skel--white" style={{ width: "80%" }} />
                <span className="wid-skel wid-skel--white-soft" style={{ width: "48%" }} />
              </span>
            </motion.div>

            {/* Scrollable Feed: Smooth Slow Scroll Up & Down Synced With Notification */}
            <motion.div
              className="wid-phone-feed-track"
              initial={false}
              animate={{ y: isNotified ? -30 : 0 }}
              transition={
                isNotified
                  ? { duration: 1.15, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 1.25, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {/* Peach Feature Hero Card at Top of Feed */}
              <div className="wid-phone-hero">
                <div className="wid-phone-hero-top">
                  <span className="wid-phone-hero-dot" />
                  <div className="wid-phone-hero-lines">
                    <span className="wid-skel wid-skel--dark" style={{ width: "80%" }} />
                    <span className="wid-skel wid-skel--soft-dark" style={{ width: "48%" }} />
                  </div>
                </div>
                <span className="wid-skel wid-skel--soft-dark" style={{ width: "78%" }} />
              </div>

              {/* Scrollable White Feed List Cards with Alternating Coral/Apricot Swatches */}
              {feedItems.map((row, idx) => (
                <div key={idx} className="wid-phone-row">
                  <span
                    className={`wid-phone-sq ${
                      row.accent ? "wid-phone-sq--accent" : "wid-phone-sq--soft"
                    }`}
                  />
                  <div className="wid-phone-lines">
                    <span className="wid-skel wid-skel--dark" style={{ width: row.w1 }} />
                    <span className="wid-skel wid-skel--phone-sub" style={{ width: row.w2 }} />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Top-Right Solid Orange Heart Circle + Rounded 5-Star Pill */}
        <motion.div
          className="wid-app-heart"
          animate={reduced ? undefined : { scale: [1, 1.1, 1], y: [0, -2.5, 0] }}
          transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 13.7 C7.7 13.7 2.2 10.1 2.2 6.0 C2.2 4.1 3.7 2.7 5.5 2.7 C6.6 2.7 7.5 3.3 8 4.1 C8.5 3.3 9.4 2.7 10.5 2.7 C12.3 2.7 13.8 4.1 13.8 6.0 C13.8 10.1 8.3 13.7 8 13.7 Z"
              fill="#111216"
            />
          </svg>
        </motion.div>

        <motion.div
          className="wid-app-stars"
          animate={reduced ? undefined : { y: [2, -2, 2] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
        >
          {[0, 1, 2, 3, 4].map((s) => {
            const isMuted = s === 4;
            return (
              <motion.svg
                key={s}
                className={isMuted ? "wid-star-icon wid-star-muted" : "wid-star-icon"}
                viewBox="0 0 16 16"
                fill="none"
                animate={
                  reduced || isMuted ? undefined : { opacity: [0.76, 1, 0.76] }
                }
                transition={
                  reduced || isMuted
                    ? undefined
                    : { duration: 1.8, delay: s * 0.25, repeat: Infinity }
                }
                aria-hidden="true"
              >
                <path
                  d="M8 1.2 L9.9 5.4 L14.5 5.9 L11.1 9.0 L12.0 13.5 L8 11.2 L4.0 13.5 L4.9 9.0 L1.5 5.9 L6.1 5.4 Z"
                  fill="currentColor"
                />
              </motion.svg>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

/* ── 05: Unified Layered UI Canvas with Synchronized Selection, Light Curve & Cursor ── */
const RAGPipelineVisual = () => {
  const reduced = useReducedMotion();
  const interactionCycle = {
    duration: 5.2,
    repeat: Infinity,
    ease: "easeInOut" as const,
  };

  const corners = [
    [68, 70],
    [166, 70],
    [68, 138],
    [166, 138],
  ];

  const swatches = [
    { cx: 250, fill: "var(--accentColor, #F97316)" },
    {
      cx: 268,
      fill: "color-mix(in srgb, var(--accentColor, #F97316) 52%, var(--wid-mock-surface))",
    },
    { cx: 286, fill: "var(--wid-ink)" },
  ];

  return (
    <div className="wid-visual-center">
      <div className="wid-svg-wrap">
        <svg
          className="wid-svg wid-rag-svg"
          viewBox="0 0 360 206"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <filter id="widRagShadow" x="-12%" y="-12%" width="124%" height="132%">
              <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000000" floodOpacity="0.1" />
            </filter>
          </defs>

          {/* Back Artboard 2 (Stepped Top-Right) */}
          <rect
            x="108"
            y="14"
            width="182"
            height="132"
            rx="14"
            fill="var(--wid-rag-board-back)"
            stroke="var(--wid-mock-border)"
            strokeWidth="1.2"
            opacity="0.5"
          />

          {/* Back Artboard 1 (Mid Layer Supporting Right Swatches) */}
          <rect
            x="82"
            y="29"
            width="182"
            height="132"
            rx="14"
            fill="var(--wid-rag-board-back)"
            stroke="var(--wid-mock-border)"
            strokeWidth="1.2"
            opacity="0.78"
          />

          {/* Front Active Artboard */}
          <rect
            x="56"
            y="44"
            width="182"
            height="132"
            rx="14"
            fill="var(--wid-rag-board)"
            stroke="var(--wid-mock-border)"
            strokeWidth="1.25"
            filter="url(#widRagShadow)"
          />

          {/* Front Header Skeleton Bar */}
          <rect x="68" y="54" width="158" height="9" rx="4.5" fill="var(--wid-bar-muted)" />

          {/* Base Soft Peach Frame (Always Visible Like Clean Card State) */}
          <motion.g
            animate={
              reduced ? undefined : { scale: [1, 1, 1.03, 1.03, 1, 1] }
            }
            transition={{
              ...interactionCycle,
              times: [0, 0.16, 0.34, 0.62, 0.78, 1],
            }}
            style={{ transformOrigin: "68px 70px" }}
          >
            <rect
              x="68"
              y="70"
              width="98"
              height="68"
              rx="6"
              fill="var(--wid-accent-tint)"
            />

            {/* Dashed Selection Bounding Frame + 4 Corner Handles (Fades In With Curve Selection) */}
            <motion.g
              initial={reduced ? { opacity: 1 } : { opacity: 0 }}
              animate={
                reduced ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0, 0] }
              }
              transition={{
                ...interactionCycle,
                times: [0, 0.16, 0.28, 0.64, 0.78, 1],
              }}
            >
              <rect
                x="68"
                y="70"
                width="98"
                height="68"
                rx="3"
                fill="none"
                stroke="var(--accentColor, #F97316)"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              {corners.map(([cx, cy], idx) => (
                <rect
                  key={`hdl-${idx}`}
                  x={cx - 3}
                  y={cy - 3}
                  width="6"
                  height="6"
                  rx="1"
                  fill="var(--wid-node-fill)"
                  stroke="var(--accentColor, #F97316)"
                  strokeWidth="1.35"
                />
              ))}
            </motion.g>
          </motion.g>

          {/* Right Side Content Lines + Interactive CTA Pill Button */}
          <rect x="176" y="72" width="48" height="6.5" rx="3.25" fill="var(--wid-bar-muted)" />
          <rect x="176" y="84" width="35" height="6.5" rx="3.25" fill="var(--wid-bar-muted)" />
          <rect x="176" y="96" width="43" height="6.5" rx="3.25" fill="var(--wid-bar-muted)" />

          {!reduced && (
            <motion.rect
              x="176"
              y="114"
              width="36"
              height="14"
              rx="7"
              fill="none"
              stroke="var(--accentColor, #F97316)"
              strokeWidth="1.5"
              animate={{
                scale: [0.85, 1.45, 1.7, 0.85, 0.85],
                opacity: [0, 0.72, 0, 0, 0],
              }}
              transition={{
                ...interactionCycle,
                times: [0, 0.08, 0.18, 0.24, 1],
              }}
              style={{ transformOrigin: "194px 121px" }}
            />
          )}

          <motion.g
            animate={
              reduced ? undefined : { scale: [1, 0.9, 1.04, 1, 1] }
            }
            transition={{
              ...interactionCycle,
              times: [0, 0.06, 0.14, 0.22, 1],
            }}
            style={{ transformOrigin: "194px 121px" }}
          >
            <rect
              x="176"
              y="114"
              width="36"
              height="14"
              rx="7"
              fill="var(--accentColor, #F97316)"
            />
            <rect
              x="190.75"
              y="117.75"
              width="6.5"
              height="6.5"
              rx="1.2"
              fill="var(--wid-node-fill)"
              stroke="var(--accentColor, #F97316)"
              strokeWidth="1.1"
            />
          </motion.g>

          {/* Front Bottom Footer Skeleton Block */}
          <rect x="68" y="147" width="158" height="17" rx="5" fill="var(--wid-bar-muted)" />

          {/* 3 Palette Swatch Circles Tucked Cleanly Along Right Step */}
          {swatches.map((sw, idx) => (
            <circle
              key={`sw-${idx}`}
              cx={sw.cx}
              cy="141"
              r="7.2"
              fill={sw.fill}
            />
          ))}

          {/* Colinear Dashed Vector Tangent Line & Grey Anchor Knobs Through (194, 121) */}
          <motion.g
            animate={
              reduced
                ? { opacity: 0.78 }
                : { opacity: [0.7, 0.7, 0.95, 0.95, 0.7, 0.7] }
            }
            transition={{
              ...interactionCycle,
              times: [0, 0.16, 0.36, 0.62, 0.84, 1],
            }}
          >
            <line
              x1="170"
              y1="141"
              x2="218"
              y2="101"
              stroke="var(--wid-muted)"
              strokeWidth="1.2"
              strokeDasharray="3.5 3.5"
            />
            <circle cx="170" cy="141" r="2.8" fill="var(--wid-muted)" />
            <circle cx="218" cy="101" r="2.8" fill="var(--wid-muted)" />
          </motion.g>

          {/* Animated Light-Orange Pen Curve: Draws Left-to-Right -> Holds -> Retracts Cleanly */}
          <motion.path
            d="M 30 164 C 48 140, 68 135, 94 142 C 126 150, 165 145, 194 121 C 223 97, 246 64, 274 64 C 300 64, 314 78, 326 95"
            stroke="var(--wid-rag-curve)"
            strokeWidth="1.9"
            strokeLinecap="round"
            initial={
              reduced
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, pathOffset: 0, opacity: 0 }
            }
            animate={
              reduced
                ? { pathLength: 1, opacity: 1 }
                : {
                    pathLength: [0, 0, 1, 1, 0, 0],
                    pathOffset: [0, 0, 0, 0, 1, 1],
                    opacity: [0, 0.92, 1, 1, 0.9, 0],
                  }
            }
            transition={{
              ...interactionCycle,
              times: [0, 0.16, 0.42, 0.64, 0.84, 1],
            }}
          />

          {/* Hollow Square Anchor Endpoints (Always Cleanly Visible, Softly Pulse With Curve) */}
          <motion.rect
            x="26.5"
            y="160.5"
            width="7"
            height="7"
            rx="1.2"
            fill="var(--wid-node-fill)"
            stroke="var(--wid-rag-curve)"
            strokeWidth="1.45"
            animate={
              reduced
                ? undefined
                : { scale: [0.95, 1.12, 1, 0.95, 0.95], opacity: [0.8, 1, 1, 0.8, 0.8] }
            }
            transition={{
              ...interactionCycle,
              times: [0, 0.22, 0.62, 0.84, 1],
            }}
            style={{ transformOrigin: "30px 164px" }}
          />
          <motion.rect
            x="322.5"
            y="91.5"
            width="7"
            height="7"
            rx="1.2"
            fill="var(--wid-node-fill)"
            stroke="var(--wid-rag-curve)"
            strokeWidth="1.45"
            animate={
              reduced
                ? undefined
                : { scale: [0.95, 0.95, 1.12, 1, 0.95], opacity: [0.8, 0.8, 1, 0.95, 0.8] }
            }
            transition={{
              ...interactionCycle,
              times: [0, 0.34, 0.46, 0.84, 1],
            }}
            style={{ transformOrigin: "326px 95px" }}
          />

          {/* Live Synced Multiplayer Pointer + "You" Pill Synchronized With Same Loop */}
          <motion.g
            animate={
              reduced
                ? { x: 244, y: 98 }
                : {
                    x: [186, 186, 166, 244, 244, 186, 186],
                    y: [124, 124, 136, 98, 98, 124, 124],
                  }
            }
            transition={{
              ...interactionCycle,
              times: [0, 0.14, 0.28, 0.44, 0.66, 0.84, 1],
            }}
          >
            <motion.g
              animate={
                reduced
                  ? undefined
                  : { scale: [1, 0.84, 1, 0.94, 1, 1] }
              }
              transition={{
                ...interactionCycle,
                times: [0, 0.06, 0.16, 0.28, 0.44, 1],
              }}
              style={{ transformOrigin: "0px 0px" }}
            >
              <path
                d="M 0 0 L 11.5 7.4 L 6.2 8.7 L 3.8 13.8 Z"
                fill="var(--wid-ink)"
                stroke="var(--wid-node-fill)"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
            </motion.g>
            <g transform="translate(10, 11)">
              <rect
                x="0"
                y="0"
                width="24"
                height="11.5"
                rx="5.75"
                fill="var(--accentColor, #F97316)"
              />
              <text
                x="12"
                y="8.1"
                textAnchor="middle"
                fill="#0b0c10"
                fontSize="6.8"
                fontFamily="Geist, -apple-system, sans-serif"
                fontWeight="700"
              >
                You
              </text>
            </g>
          </motion.g>
        </svg>
      </div>
    </div>
  );
};

/* ── 06 Wide Card: Unified Edge/Cloud SVG Diagram, Connected Lanes, Standalone Cloud & Travelling Beat Line ── */
const EdgeCloudVisual = () => {
  const reduced = useReducedMotion();
  const serverRows = [40, 103, 166];
  const targets = [
    { y: 40, label: "JETSON" },
    { y: 102, label: "API" },
    { y: 164, label: "CLOUD" },
  ];

  // Dense 28-step uniform arc-length Bezier paths joining server edge (x=114) -> 4-lobe Cloud (267,104 .. 355,105) -> endpoints (x=496)
  const curveSteps = 28;
  const edgeFlowLanes = [
    "M 114 40 C 184 40, 204 104, 267 104",
    "M 114 103 C 178 103, 212 104, 267 104",
    "M 114 166 C 184 166, 204 104, 267 104",
    "M 355 105 C 418 105, 434 40, 496 40",
    "M 355 105 C 415 105, 440 102, 496 102",
    "M 355 105 C 418 105, 434 164, 496 164",
  ];

  const laneTopIn = sampleCubicBezier([114, 40], [184, 40], [204, 104], [267, 104], curveSteps);
  const laneMidIn = sampleCubicBezier([114, 103], [178, 103], [212, 104], [267, 104], curveSteps);
  const laneBotIn = sampleCubicBezier([114, 166], [184, 166], [204, 104], [267, 104], curveSteps);

  const laneTopOut = sampleCubicBezier([355, 105], [418, 105], [434, 40], [496, 40], curveSteps);
  const laneMidOut = sampleCubicBezier([355, 105], [415, 105], [440, 102], [496, 102], curveSteps);
  const laneBotOut = sampleCubicBezier([355, 105], [418, 105], [434, 164], [496, 164], curveSteps);

  // Smooth single-dot-per-lane traffic at a balanced, lively pace
  const edgePackets = [
    { path: laneTopIn, delay: 0, dur: 2.65, r: 3.0 },
    { path: laneMidIn, delay: 0.9, dur: 2.45, r: 2.8 },
    { path: laneBotIn, delay: 1.75, dur: 2.65, r: 3.0 },
    { path: laneTopOut, delay: 1.3, dur: 2.65, r: 3.0 },
    { path: laneMidOut, delay: 0.45, dur: 2.45, r: 2.8 },
    { path: laneBotOut, delay: 2.05, dur: 2.65, r: 3.0 },
  ];

  const fadeSteps = Array.from({ length: curveSteps + 1 }, (_, idx) => {
    if (idx <= 1 || idx >= curveSteps - 1) return 0;
    if (idx === 2 || idx === curveSteps - 2) return 0.4;
    if (idx === 3 || idx === curveSteps - 3) return 0.82;
    return 1;
  });

  return (
    <div className="wid-edge-stage">
      <svg
        className="wid-edge-svg"
        viewBox="0 0 580 206"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="widCloudHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accentColor, #F97316)" stopOpacity="0.38" />
            <stop offset="55%" stopColor="var(--accentColor, #F97316)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--accentColor, #F97316)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="widCloudFill" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="var(--wid-mock-surface)" />
            <stop offset="100%" stopColor="var(--wid-mock-inner)" />
          </linearGradient>
          <filter id="widCloudShadow" x="-20%" y="-25%" width="140%" height="165%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#F97316" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* Left 3 Connected Server / Edge Hardware Cards (x: 18..114) */}
        {serverRows.map((yc, idx) => (
          <g key={`srv-${idx}`}>
            <rect
              x="18"
              y={yc - 18}
              width="96"
              height="36"
              rx="9"
              fill="var(--wid-mock-surface)"
              stroke="var(--wid-mock-border)"
              strokeWidth="1.2"
            />
            <rect
              x="31"
              y={yc - 7}
              width="38"
              height="5"
              rx="2.5"
              fill="var(--wid-bar-dark)"
            />
            <rect
              x="31"
              y={yc + 2}
              width="24"
              height="4.5"
              rx="2.2"
              fill="var(--wid-bar-muted)"
            />
            <motion.circle
              cx="99"
              cy={yc}
              fill="var(--accentColor, #F97316)"
              animate={
                reduced
                  ? { r: 3.5, opacity: 0.9 }
                  : { r: [3, 4.2, 3], opacity: [0.45, 1, 0.45] }
              }
              transition={{ duration: 1.9, delay: idx * 0.42, repeat: Infinity }}
            />
          </g>
        ))}

        {/* Continuous Hairline Base Curves + Smooth Flowing Dashed Overlay */}
        {edgeFlowLanes.map((d, idx) => (
          <g key={`lane-${idx}`}>
            <path
              d={d}
              stroke="var(--wid-line-muted)"
              strokeWidth="1.05"
              opacity="0.7"
            />
            <motion.path
              d={d}
              stroke="var(--wid-accent-bar-mid)"
              strokeWidth="1.25"
              strokeDasharray="6 9"
              strokeLinecap="round"
              animate={reduced ? undefined : { strokeDashoffset: [0, -30] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </g>
        ))}

        {/* Smooth Signal Packets (1 Dot Per Lane) */}
        {!reduced &&
          edgePackets.map((pkt, idx) => (
            <motion.circle
              key={`ep-${idx}`}
              r={pkt.r}
              fill="var(--accentColor, #F97316)"
              animate={{
                cx: pkt.path.cx,
                cy: pkt.path.cy,
                opacity: fadeSteps,
              }}
              transition={{
                duration: pkt.dur,
                delay: pkt.delay,
                repeat: Infinity,
                repeatDelay: 0.45,
                ease: "linear",
              }}
            />
          ))}

        {/* Glowing Ambient Cloud Halo + Lower Rotating Dotted Orbit Ring */}
        <motion.circle
          cx="311"
          cy="96"
          fill="url(#widCloudHalo)"
          animate={
            reduced
              ? { r: 66 }
              : { r: [58, 76, 58], opacity: [0.76, 1, 0.76] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="311"
          cy="107"
          r="32"
          fill="none"
          stroke="var(--wid-accent-bar-mid)"
          strokeWidth="1.2"
          strokeDasharray="2 5"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "311px 107px" }}
        />

        {/* Balanced 4-Lobe Cloud Silhouette (Clear Left Puff + Shoulder + Center Crown + Right Puff, Level Base) */}
        <path
          d="M 282.84 119.56 A 15.84 15.84 0 0 1 276.29 89.3 A 12.67 12.67 0 0 1 292.9 80.17 A 22 22 0 0 1 335.36 91.45 A 14.52 14.52 0 1 1 340.48 119.56 Z"
          fill="url(#widCloudFill)"
          stroke="var(--accentColor, #F97316)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#widCloudShadow)"
        />

        {/* Full Start-to-End Telemetry Heartbeat: Draws Completely Left-to-Right -> Brief Hold -> Smoothly Disappears */}
        {!reduced && (
          <motion.path
            d="M 164 176 H 264 L 274 162 L 283 190 L 293 154 L 302 184 L 311 176 H 442"
            stroke="var(--accentColor, #F97316)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 1, 0, 0],
              pathOffset: [0, 0, 0, 1, 1],
              opacity: [0.92, 1, 1, 0.9, 0],
            }}
            transition={{
              duration: 3.1,
              times: [0, 0.36, 0.56, 0.9, 1],
              repeat: Infinity,
              repeatDelay: 0.4,
              ease: "easeInOut",
            }}
          />
        )}

        {/* Right Endpoint Circles Joined at Exact x = 496 */}
        {targets.map((target, idx) => (
          <g key={target.label}>
            <motion.circle
              cx="514"
              cy={target.y}
              fill="none"
              stroke="var(--wid-accent-bar-mid)"
              strokeWidth="1"
              animate={
                reduced
                  ? { r: 24, opacity: 0.4 }
                  : { r: [18, 28, 18], opacity: [0.58, 0.14, 0.58] }
              }
              transition={{ duration: 2.5, delay: idx * 0.45, repeat: Infinity }}
            />
            <circle
              cx="514"
              cy={target.y}
              r="18"
              fill="var(--wid-node-fill)"
              stroke="var(--wid-line-muted)"
              strokeWidth="1.4"
            />
            <text
              x="514"
              y={target.y + 3.2}
              textAnchor="middle"
              fill="var(--wid-ink)"
              fontSize="7.5"
              fontFamily="Geist Mono, monospace"
              fontWeight="600"
              letterSpacing="0.06em"
            >
              {target.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export const WhatIDoCardVisual = ({ variant }: { variant: CapabilityVisualKey }) => {
  switch (variant) {
    case "software":
      return <CodeWorkspaceVisual />;
    case "agents":
      return <NeuralAgentVisual />;
    case "ml":
      return <MLForecastVisual />;
    case "apps":
      return <AppPlatformVisual />;
    case "rag":
      return <RAGPipelineVisual />;
    case "edge":
      return <EdgeCloudVisual />;
  }
};
