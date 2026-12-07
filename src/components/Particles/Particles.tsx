import { useEffect, useRef, useState } from "react";
import { ParticlesScene } from "./ParticlesScene";
import "./Particles.css";

interface StaticDot {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  opacity: number;
}

/** Lightweight deterministic SVG fallback when WebGL is unavailable or fails. */
function buildFallbackDots(): StaticDot[] {
  const dots: StaticDot[] = [];
  const palette = ["#FF713D", "#A63D2F", "#4A2B24", "#8B8582", "#FFB494"];
  let seed = 4219;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = 0; i < 240; i++) {
    const a = rand() * Math.PI * 2;
    const rad = Math.pow(rand(), 0.55) * 210;
    const warp = Math.sin(a * 3) * 26;
    dots.push({
      cx: 300 + Math.cos(a) * (rad + warp) * 1.08,
      cy: 280 + Math.sin(a) * (rad - warp * 0.6) * 0.85,
      r: 1.1 + rand() * 2.2,
      fill: palette[Math.floor(rand() * palette.length)],
      opacity: 0.35 + rand() * 0.55,
    });
  }
  return dots;
}

const FALLBACK_DOTS = buildFallbackDots();

const StaticParticleFallback = () => (
  <svg
    className="particle-bg-fallback"
    viewBox="0 0 600 560"
    aria-hidden="true"
    focusable="false"
  >
    {FALLBACK_DOTS.map((d, idx) => (
      <circle
        key={idx}
        cx={d.cx}
        cy={d.cy}
        r={d.r}
        fill={d.fill}
        fillOpacity={d.opacity}
      />
    ))}
  </svg>
);

interface ParticlesProps {
  /** Active sculpture shape index synced to the rotating hero keyword (0..4). */
  activeShapeIndex?: number;
}

const Particles = ({ activeShapeIndex = 0 }: ParticlesProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<ParticlesScene | null>(null);
  const initialShapeRef = useRef(activeShapeIndex);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Schedule WebGL initialization asynchronously so initial text paint is never blocked
    const frameId = window.requestAnimationFrame(() => {
      sceneRef.current = new ParticlesScene({
        container,
        initialShapeIndex: initialShapeRef.current,
        onWebGLError: () => setWebglFailed(true),
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      sceneRef.current?.destroy();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.setActiveShapeIndex(activeShapeIndex);
  }, [activeShapeIndex]);

  return (
    <div
      ref={containerRef}
      className="particle-bg-layer hero-visual-stage"
      aria-hidden="true"
    >
      <div className="particle-bg-dots" />
      <div className="particle-bg-aura" />
      {webglFailed && <StaticParticleFallback />}
    </div>
  );
};

export default Particles;
