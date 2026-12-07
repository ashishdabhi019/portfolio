import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Workflow } from "lucide-react";
import {
  SiAnthropic,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHuggingface,
  SiJavascript,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiNvidia,
  SiOllama,
  SiOpenai,
  SiOpencv,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiYolo,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { EDITORIAL_EASE, VIEWPORT_REVEAL } from "./utils/motionPresets";
import "./styles/TechStack.css";

type StackIcon = IconType | typeof Workflow;

interface PlateTile {
  label: string;
  Icon: StackIcon;
  brandColor: string;
  pos: { top: number; left: number }; // percentage 0..100 inside square 3D floor
}

interface StackLayer {
  id: string;
  code: string;
  title: string;
  shortLabel: string;
  description: string;
  summaryIcons: StackIcon[];
  chips: string[];
  plateTiles: PlateTile[];
  floorIndex: number; // 0 = L01 bottom (0cqw) -> 4 = L05 top (56cqw)
}

// Balanced 3D floor coordinates per tile, leaving the bottom-left layer label clear
const LATTICE_POS = [
  { top: 24, left: 22 },
  { top: 18, left: 52 },
  { top: 30, left: 80 },
  { top: 58, left: 24 },
  { top: 52, left: 54 },
  { top: 70, left: 78 },
  { top: 84, left: 46 },
] as const;

const PILLAR_CORNERS = [
  { left: "0%", top: "0%" },
  { left: "100%", top: "0%" },
  { left: "0%", top: "100%" },
  { left: "100%", top: "100%" },
] as const;

const DATA_PACKETS = [
  { left: "30%", top: "30%", duration: "3s", delay: "0s" },
  { left: "70%", top: "40%", duration: "3.4s", delay: "0.7s" },
  { left: "45%", top: "70%", duration: "3.8s", delay: "1.4s" },
  { left: "75%", top: "78%", duration: "4.2s", delay: "2.1s" },
  { left: "20%", top: "75%", duration: "4.6s", delay: "2.8s" },
] as const;

const STACK_LAYERS: StackLayer[] = [
  {
    id: "frontend",
    code: "L05",
    title: "Frontend & UI",
    shortLabel: "Frontend & UI",
    floorIndex: 4,
    description:
      "Responsive React & TypeScript interfaces, live dashboards, and fluid micro-interactions people love to use.",
    summaryIcons: [SiReact, SiNextdotjs, SiTypescript, SiTailwindcss],
    chips: [
      "REACT",
      "NEXT.JS",
      "TYPESCRIPT",
      "TAILWIND CSS",
      "FRAMER MOTION",
      "JAVASCRIPT",
    ],
    plateTiles: [
      {
        label: "React",
        Icon: SiReact,
        brandColor: "#61DAFB",
        pos: LATTICE_POS[0],
      },
      {
        label: "Next.js",
        Icon: SiNextdotjs,
        brandColor: "var(--es-ink)",
        pos: LATTICE_POS[1],
      },
      {
        label: "TypeScript",
        Icon: SiTypescript,
        brandColor: "#3178C6",
        pos: LATTICE_POS[2],
      },
      {
        label: "Tailwind CSS",
        Icon: SiTailwindcss,
        brandColor: "#06B6D4",
        pos: LATTICE_POS[3],
      },
      {
        label: "Framer Motion",
        Icon: SiFramer,
        brandColor: "#8B5CF6",
        pos: LATTICE_POS[4],
      },
      {
        label: "JavaScript",
        Icon: SiJavascript,
        brandColor: "#EAB308",
        pos: LATTICE_POS[5],
      },
    ],
  },
  {
    id: "agents",
    code: "L04",
    title: "Agents & LLMs",
    shortLabel: "Agents & LLMs",
    floorIndex: 3,
    description:
      "Autonomous multi-agent workflows, offline FAISS RAG pipelines, and local or frontier LLM orchestration.",
    summaryIcons: [SiLangchain, SiOpenai, SiAnthropic, SiOllama],
    chips: [
      "LANGCHAIN",
      "LANGGRAPH",
      "OLLAMA",
      "OPENAI API",
      "CLAUDE API",
      "GEMINI",
      "N8N",
      "HUGGING FACE",
    ],
    plateTiles: [
      {
        label: "LangChain",
        Icon: SiLangchain,
        brandColor: "#10B981",
        pos: LATTICE_POS[0],
      },
      {
        label: "OpenAI",
        Icon: SiOpenai,
        brandColor: "var(--es-ink)",
        pos: LATTICE_POS[1],
      },
      {
        label: "Claude",
        Icon: SiAnthropic,
        brandColor: "#D97757",
        pos: LATTICE_POS[2],
      },
      {
        label: "Gemini",
        Icon: SiGooglegemini,
        brandColor: "#4285F4",
        pos: LATTICE_POS[3],
      },
      {
        label: "Ollama",
        Icon: SiOllama,
        brandColor: "var(--es-ink)",
        pos: LATTICE_POS[4],
      },
      {
        label: "Hugging Face",
        Icon: SiHuggingface,
        brandColor: "#F59E0B",
        pos: LATTICE_POS[5],
      },
      {
        label: "n8n Agents",
        Icon: Workflow,
        brandColor: "#F97316",
        pos: LATTICE_POS[6],
      },
    ],
  },
  {
    id: "ml-vision",
    code: "L03",
    title: "Vision, ML & Voice",
    shortLabel: "Vision, ML & Voice",
    floorIndex: 2,
    description:
      "Industrial YOLOv8 detection, OpenCV camera inspection, scikit-learn models, and LiveKit/Whisper voice AI.",
    summaryIcons: [SiPython, SiYolo, SiOpencv, SiPytorch],
    chips: [
      "PYTHON",
      "YOLOV8",
      "OPENCV",
      "PYTORCH",
      "TENSORFLOW",
      "SCIKIT-LEARN",
      "LIVEKIT",
      "WHISPER",
    ],
    plateTiles: [
      {
        label: "Python",
        Icon: SiPython,
        brandColor: "#3776AB",
        pos: LATTICE_POS[0],
      },
      {
        label: "YOLOv8",
        Icon: SiYolo,
        brandColor: "#0B64F4",
        pos: LATTICE_POS[1],
      },
      {
        label: "OpenCV",
        Icon: SiOpencv,
        brandColor: "#5C3EE8",
        pos: LATTICE_POS[2],
      },
      {
        label: "PyTorch",
        Icon: SiPytorch,
        brandColor: "#EE4C2C",
        pos: LATTICE_POS[3],
      },
      {
        label: "TensorFlow",
        Icon: SiTensorflow,
        brandColor: "#FF6F00",
        pos: LATTICE_POS[4],
      },
      {
        label: "scikit-learn",
        Icon: SiScikitlearn,
        brandColor: "#F7931E",
        pos: LATTICE_POS[5],
      },
    ],
  },
  {
    id: "data-api",
    code: "L02",
    title: "APIs & Data Systems",
    shortLabel: "APIs & Data",
    floorIndex: 1,
    description:
      "FastAPI & Django REST backends, FAISS & ChromaDB vector stores, live MQTT telemetry, and relational databases.",
    summaryIcons: [SiFastapi, SiDjango, SiPostgresql, SiMongodb],
    chips: [
      "FASTAPI",
      "DJANGO",
      "FLASK",
      "NODE.JS",
      "POSTGRESQL",
      "MONGODB",
      "FAISS",
      "CHROMADB",
    ],
    plateTiles: [
      {
        label: "FastAPI",
        Icon: SiFastapi,
        brandColor: "#009688",
        pos: LATTICE_POS[0],
      },
      {
        label: "Django",
        Icon: SiDjango,
        brandColor: "#10B981",
        pos: LATTICE_POS[1],
      },
      {
        label: "Flask",
        Icon: SiFlask,
        brandColor: "var(--es-ink)",
        pos: LATTICE_POS[2],
      },
      {
        label: "Node.js",
        Icon: SiNodedotjs,
        brandColor: "#5FA04E",
        pos: LATTICE_POS[3],
      },
      {
        label: "PostgreSQL",
        Icon: SiPostgresql,
        brandColor: "#4169E1",
        pos: LATTICE_POS[4],
      },
      {
        label: "MongoDB",
        Icon: SiMongodb,
        brandColor: "#47A248",
        pos: LATTICE_POS[5],
      },
    ],
  },
  {
    id: "infra",
    code: "L01",
    title: "Edge & Infrastructure",
    shortLabel: "Edge & DevOps",
    floorIndex: 0,
    description:
      "Quantized LoRA & vision models deployed on NVIDIA Jetson edge hardware, Docker containers, and CI/CD pipelines.",
    summaryIcons: [SiNvidia, SiDocker, SiLinux, SiGithub],
    chips: [
      "NVIDIA JETSON",
      "DOCKER",
      "LINUX",
      "GITHUB",
      "VERCEL",
      "MQTT / IOT",
      "REST APIS",
    ],
    plateTiles: [
      {
        label: "NVIDIA Jetson",
        Icon: SiNvidia,
        brandColor: "#76B900",
        pos: LATTICE_POS[0],
      },
      {
        label: "Docker",
        Icon: SiDocker,
        brandColor: "#2496ED",
        pos: LATTICE_POS[1],
      },
      {
        label: "Linux",
        Icon: SiLinux,
        brandColor: "#F59E0B",
        pos: LATTICE_POS[2],
      },
      {
        label: "n8n Automation",
        Icon: Workflow,
        brandColor: "#F97316",
        pos: LATTICE_POS[3],
      },
      {
        label: "Vercel",
        Icon: SiVercel,
        brandColor: "var(--es-ink)",
        pos: LATTICE_POS[4],
      },
      {
        label: "Git",
        Icon: SiGit,
        brandColor: "#F05032",
        pos: LATTICE_POS[5],
      },
      {
        label: "GitHub",
        Icon: SiGithub,
        brandColor: "var(--es-ink)",
        pos: LATTICE_POS[6],
      },
    ],
  },
];

// Bottom-to-top DOM order (L01 0cqw -> L05 56cqw) so 3D depth sorting is clean across Safari & Chrome
const FLOORS_BOTTOM_UP = [...STACK_LAYERS].reverse();

const AUTO_CYCLE_MS = 3200;

const TechStack = () => {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isMousePaused, setIsMousePaused] = useState(false);
  const [cycleSeed, setCycleSeed] = useState(0);

  // Fallback timer only if OS reduced-motion disables the CSS progress-bar keyframe
  useEffect(() => {
    if (!reduced || isMousePaused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STACK_LAYERS.length);
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [reduced, isMousePaused, cycleSeed]);

  const handleSelectLayer = (index: number) => {
    setActiveIndex(index);
    setCycleSeed((prev) => prev + 1);
  };

  const handleAdvanceNext = () => {
    setActiveIndex((prev) => (prev + 1) % STACK_LAYERS.length);
  };

  const activeLayerId = STACK_LAYERS[activeIndex]?.id;

  return (
    <div className="es-section">
      {/* Right-side warm ambient glow matching showcase lighting */}
      <div className="es-side-glow" aria-hidden="true" />
      <div className="es-side-glow-secondary" aria-hidden="true" />

      <div className="es-container">
        <div
          className="es-grid"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setIsMousePaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setIsMousePaused(false);
          }}
        >
          {/* Left Column: Eyebrow + Display Heading + 5 Stack Layers */}
          <div className="es-left-col">
            <motion.div
              className="es-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            >
              <span className="es-eyebrow-num">(04)</span>
              <span className="es-eyebrow-line" aria-hidden="true" />
              <span className="es-eyebrow-label">ENGINEERING TOOLKIT</span>
            </motion.div>

            <motion.div
              className="es-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            >
              <h2 className="es-heading">
                <span className="es-heading-line">Modern</span>
                <span className="es-heading-line">AI stacks,</span>
                <span className="es-heading-line">
                  <em className="es-heading-serif">mastered</em>
                  <span className="es-heading-dot">.</span>
                </span>
              </h2>

              <p className="es-subtitle">
                Battle-tested frameworks, edge vision runtimes, and full-stack
                tools selected so every product runs fast today and scales
                effortlessly tomorrow.
              </p>
            </motion.div>

            <div className="es-accordion" role="list">
              {STACK_LAYERS.map((layer, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={layer.id}
                    role="listitem"
                    className={`es-row${isActive ? " is-active" : ""}`}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") handleSelectLayer(index);
                    }}
                  >
                    <button
                      type="button"
                      className="es-row-trigger"
                      aria-expanded={isActive}
                      onClick={() => handleSelectLayer(index)}
                      data-cursor="disable"
                    >
                      <span className="es-row-left">
                        <span className="es-row-code">{layer.code}</span>
                        <span className="es-row-title">{layer.title}</span>
                      </span>

                      <span className="es-row-icons" aria-hidden="true">
                        {layer.summaryIcons.map((Icon, iIdx) => (
                          <span key={iIdx} className="es-row-icon-badge">
                            <Icon />
                          </span>
                        ))}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key="drawer"
                          className="es-row-drawer"
                          initial={
                            reduced
                              ? { height: "auto", opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: { duration: 0.34, ease: EDITORIAL_EASE },
                            opacity: { duration: 0.24, ease: "easeOut" },
                          }}
                        >
                          <div className="es-row-content">
                            <p className="es-row-desc">{layer.description}</p>
                            <div className="es-chip-list">
                              {layer.chips.map((chip) => (
                                <span key={chip} className="es-chip">
                                  {chip}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {isActive && !reduced && (
                      <span
                        key={`prog-${activeIndex}-${cycleSeed}`}
                        className="es-row-progress"
                        style={{
                          animationDuration: `${AUTO_CYCLE_MS}ms`,
                          animationPlayState: isMousePaused
                            ? "paused"
                            : "running",
                        }}
                        onAnimationEnd={handleAdvanceNext}
                        aria-hidden="true"
                      />
                    )}
                    {isActive && reduced && (
                      <span
                        className="es-row-progress is-static"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: True CSS 3D 5-Layer Stack (rotateX 58deg, rotateZ -42deg) */}
          <div className="es-right-col" aria-hidden="true">
            <div className="es-iso-container">
              <div className="es-stage-3d">
                <div className="es-assembly-3d">
                  {/* 4 Vertical 3D Corner Pillars */}
                  {PILLAR_CORNERS.map((corner, cIdx) => (
                    <span
                      key={cIdx}
                      data-pillar="true"
                      className="es-pillar-3d"
                      style={{ left: corner.left, top: corner.top }}
                    />
                  ))}

                  {/* 5 Rising Glowing Orange Data Packets */}
                  {!reduced && (
                    <div data-packets="true" className="es-packets-3d">
                      {DATA_PACKETS.map((packet, pIdx) => (
                        <span
                          key={pIdx}
                          className="es-packet-dot"
                          style={{
                            left: packet.left,
                            top: packet.top,
                            animation: `es-stack-rise ${packet.duration} cubic-bezier(0.45, 0, 0.55, 1) ${packet.delay} infinite both`,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* 5 True 3D Floor Layers */}
                  {FLOORS_BOTTOM_UP.map((layer) => {
                    const isActive = layer.id === activeLayerId;
                    const layerIdx = STACK_LAYERS.findIndex(
                      (item) => item.id === layer.id,
                    );

                    return (
                      <div
                        key={layer.id}
                        data-floor="true"
                        className="es-floor-3d"
                        style={{
                          transform: `translateZ(${layer.floorIndex * 14}cqw)`,
                        }}
                        onClick={() => handleSelectLayer(layerIdx)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") {
                            handleSelectLayer(layerIdx);
                          }
                        }}
                      >
                        <div
                          className={`es-plate-3d${isActive ? " is-active" : ""}`}
                        >
                          <span className="es-plate-grid" />
                          <span className="es-plate-label">
                            {layer.code} · {layer.shortLabel}
                          </span>

                          {layer.plateTiles.map((tile, tIdx) => {
                            const TileIcon = tile.Icon;
                            return (
                              <div
                                key={tile.label}
                                className="es-tile-3d"
                                style={{
                                  left: `${tile.pos.left}%`,
                                  top: `${tile.pos.top}%`,
                                }}
                              >
                                <span
                                  className={`es-tile-pad${isActive ? " is-active" : ""}`}
                                >
                                  <TileIcon />
                                </span>

                                <span data-unspin="true" className="es-unspin">
                                  <span
                                    className={`es-unspin-inner${isActive ? " is-active" : ""}`}
                                    style={{
                                      transitionDelay: isActive
                                        ? `${tIdx * 60}ms`
                                        : "0ms",
                                    }}
                                  >
                                    <span
                                      className="es-pop-face"
                                      style={{ color: tile.brandColor }}
                                      title={tile.label}
                                    >
                                      <TileIcon />
                                    </span>
                                  </span>
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
