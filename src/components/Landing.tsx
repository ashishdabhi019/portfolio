import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Particles from "./Particles/Particles";
import "./styles/Landing.css";

const HERO_WORDS = [
  "intelligent",
  "connected",
  "autonomous",
  "scalable",
  "adaptive",
];

const Landing = () => {
  const navigate = useNavigate();
  const [stepCount, setStepCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setStepCount((prev) => (prev + 1) % (HERO_WORDS.length * 2));
    }, 3800);

    return () => window.clearInterval(timer);
  }, []);

  const currentWord = HERO_WORDS[stepCount % HERO_WORDS.length];
  const activeShapeIndex = Math.floor(stepCount / 2);

  const handleContactScroll = () => {
    const lenis = (
      window as unknown as {
        __lenisInstance?: {
          scrollTo: (
            target: string | number | HTMLElement,
            options?: { offset?: number; immediate?: boolean }
          ) => void;
        };
      }
    ).__lenisInstance;

    const target = document.getElementById("contact-form");
    if (lenis && target) {
      lenis.scrollTo(target, { offset: 0, immediate: false });
      return;
    }
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleExploreWork = () => {
    navigate("/work");
  };

  return (
    <section className="landing-section" id="landingDiv">
      {/* Three.js 3D particle canvas */}
      <Particles activeShapeIndex={activeShapeIndex} />

      <div className="landing-inner">
        <div className="landing-main-block">
          {/* Eyebrow Role Badge */}
          <div className="landing-eyebrow hero-stagger">
            <span className="landing-eyebrow-dot" aria-hidden="true" />
            <span className="landing-eyebrow-text">
              ASHISH DABHI · AI / ML &amp; FULL-STACK ENGINEER
            </span>
          </div>

          {/* Strict 2-Line Editorial Display Headline on Desktop */}
          <h1 className="landing-headline hero-stagger">
            <span className="landing-headline-top">Building</span>
            <span className="landing-headline-bottom">
              <span className="landing-word-slot">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={currentWord}
                    className="landing-word-italic"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {currentWord}
                  </motion.span>
                </AnimatePresence>
              </span>
              <motion.span layout="position" className="landing-word-solid">
                systems.
              </motion.span>
            </span>
          </h1>

          {/* Original Executive Engineering Summary */}
          <p className="landing-lead hero-stagger">
            I help teams turn ambitious AI concepts into dependable software.
            From custom agents and RAG pipelines to edge vision and full-stack
            platforms, I build products engineered to ship faster and run
            smoothly.
          </p>

          {/* Dual CTA Pills */}
          <div className="landing-actions hero-stagger">
            <button
              type="button"
              className="landing-cta-primary"
              onClick={handleContactScroll}
              data-cursor="disable"
            >
              <span className="landing-cta-primary__text">Get in touch</span>
              <span className="landing-cta-primary__icon" aria-hidden="true">
                <span className="landing-cta-arrow-track">
                  <svg
                    className="landing-cta-arrow landing-cta-arrow--front"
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
                    className="landing-cta-arrow landing-cta-arrow--back"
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

            <button
              type="button"
              className="landing-cta-secondary"
              onClick={handleExploreWork}
              data-cursor="disable"
            >
              <span className="landing-cta-secondary__text">View projects</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Landing;
