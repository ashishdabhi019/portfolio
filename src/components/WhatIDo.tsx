import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ALL_PROJECTS } from "../data/projectsData";
import {
  CapabilityVisualKey,
  WhatIDoCardVisual,
} from "./WhatIDoVisuals";
import {
  EDITORIAL_EASE,
  VIEWPORT_REVEAL,
  staggerDelay,
} from "./utils/motionPresets";
import "./styles/WhatIDo.css";

interface CapabilityCard {
  num: string;
  tag: string;
  title: string;
  description: string;
  visual: CapabilityVisualKey;
  span: 7 | 5 | 4 | 12;
}

const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    num: "01",
    tag: "FULL-STACK",
    title: "Full-Stack Software & APIs",
    description:
      "Production backends, real-time tracking platforms, and scalable REST APIs built with Python, FastAPI, Django, React, Node.js, PostgreSQL, and MongoDB.",
    visual: "software",
    span: 7,
  },
  {
    num: "02",
    tag: "AI AGENTS",
    title: "AI Agents\n& Automation",
    description:
      "Autonomous conversational assistants, voice AI chatbots, and multi-agent N8N & LangGraph workflows engineered to reason and automate real work.",
    visual: "agents",
    span: 5,
  },
  {
    num: "03",
    tag: "ML & VISION",
    title: "Computer Vision & ML",
    description:
      "YOLOv8 detection, OpenCV inspection pipelines, and scikit-learn predictive models delivering up to 98.4% precision across industrial camera feeds.",
    visual: "ml",
    span: 4,
  },
  {
    num: "04",
    tag: "WEB APPS",
    title: "Interactive Web Platforms",
    description:
      "Responsive React & TypeScript web apps and live operator dashboards built cleanly for speed, intuitive UX, and seamless cross-device usability.",
    visual: "apps",
    span: 4,
  },
  {
    num: "05",
    tag: "RAG & NLP",
    title: "RAG & NLP\nSystems",
    description:
      "Custom retrieval-augmented pipelines using LangChain, Hugging Face, and OpenAI to turn complex PDFs and policies into accurate instant answers.",
    visual: "rag",
    span: 4,
  },
  {
    num: "06",
    tag: "EDGE & DEVOPS",
    title: "Edge AI & Deployment",
    description:
      "Deploying optimized inference models directly onto NVIDIA Jetson edge hardware and cloud containers so intelligent systems run fast and reliably.",
    visual: "edge",
    span: 12,
  },
];

const WhatIDo = () => {
  const navigate = useNavigate();

  const handleOpenWork = () => {
    navigate("/work");
  };

  return (
    <section
      id="whatido"
      className="whatido-section"
      aria-label="What I do — Core capabilities"
    >
      <div className="whatido-container">
        {/* Eyebrow Tag: (02) —— WHAT I DO */}
        <motion.div
          className="whatido-eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        >
          <span className="whatido-eyebrow-num">(02)</span>
          <span className="whatido-eyebrow-line" aria-hidden="true" />
          <span className="whatido-eyebrow-label">WHAT I DO</span>
        </motion.div>

        {/* 2-Column Editorial Header */}
        <div className="whatido-header">
          <motion.h2
            className="whatido-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.65, delay: 0.05, ease: EDITORIAL_EASE }}
          >
            <span className="whatido-heading-line">AI &amp; Software,</span>
            <span className="whatido-heading-line">
              built to <em className="whatido-heading-serif">scale</em>
              <span className="whatido-heading-dot">.</span>
            </span>
          </motion.h2>

          <motion.p
            className="whatido-summary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.65, delay: 0.12, ease: EDITORIAL_EASE }}
          >
            Autonomous AI agents, RAG pipelines, edge computer vision, and
            full-stack platforms — six specialized capabilities engineered from
            architecture to production.
          </motion.p>
        </div>

        {/* 2 -> 3 -> 1 Bento Grid */}
        <div className="whatido-bento-grid">
          {CAPABILITY_CARDS.map((card, index) => {
            const isWide = card.span === 12;
            return (
              <motion.article
                key={card.num}
                className={`wid-card wid-card--span-${card.span}${
                  isWide ? " wid-card--wide" : ""
                }`}
                onClick={handleOpenWork}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenWork();
                  }
                }}
                data-cursor="disable"
                initial={{ opacity: 0, y: 36, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_REVEAL}
                transition={{
                  duration: 0.68,
                  delay: staggerDelay(index, 0.08, 0.36),
                  ease: EDITORIAL_EASE,
                }}
              >
                {isWide ? (
                  <>
                    <div className="wid-card-body wid-card-body--wide">
                      <div className="wid-card-meta">
                        <span className="wid-card-pill">{card.tag}</span>
                        <span className="wid-card-num">{card.num}</span>
                      </div>

                      <div className="wid-card-title-row">
                        <h3 className="wid-card-title">{card.title}</h3>
                        <span className="wid-card-arrow" aria-hidden="true">
                          →
                        </span>
                      </div>

                      <p className="wid-card-desc">{card.description}</p>
                    </div>

                    <div className="wid-card-visual wid-card-visual--wide">
                      <div className="wid-card-grid-bg" aria-hidden="true" />
                      <WhatIDoCardVisual variant={card.visual} />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="wid-card-visual">
                      <div className="wid-card-grid-bg" aria-hidden="true" />
                      <WhatIDoCardVisual variant={card.visual} />
                    </div>

                    <div className="wid-card-body">
                      <div className="wid-card-meta">
                        <span className="wid-card-pill">{card.tag}</span>
                        <span className="wid-card-num">{card.num}</span>
                      </div>

                      <div className="wid-card-title-row">
                        <h3 className="wid-card-title">{card.title}</h3>
                        <span className="wid-card-arrow" aria-hidden="true">
                          →
                        </span>
                      </div>

                      <p className="wid-card-desc">{card.description}</p>
                    </div>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Centered Action Pill */}
        <motion.div
          className="whatido-footer-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.6, delay: 0.14, ease: EDITORIAL_EASE }}
        >
          <button
            type="button"
            className="wid-all-btn"
            onClick={handleOpenWork}
            data-cursor="disable"
          >
            <span className="wid-all-btn__text">
              All {ALL_PROJECTS.length} projects
            </span>
            <span className="wid-all-btn__icon" aria-hidden="true">
              <span className="wid-all-btn__track">
                <svg
                  className="wid-all-arrow wid-all-arrow--front"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
                <svg
                  className="wid-all-arrow wid-all-arrow--back"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatIDo;
