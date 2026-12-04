import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import Footer from "./Footer";
import { GreoButton } from "./GreoPage";
import WorkCardVisual from "./WorkCardVisual";
import {
  ALL_PROJECTS,
  WORK_CATEGORIES,
  ProjectItem,
  WorkCategory,
} from "../data/projectsData";
import "./styles/WorkPage.css";

type LenisWindow = Omit<Window, "lenis"> & {
  __lenisInstance?: Lenis | null;
  lenis?: Lenis | null;
};

const DEFAULT_DOCUMENT_TITLE = "Ashish Dabhi | AI/ML Engineer";

const getContrastOnHex = (rawColor: string): "dark" | "light" => {
  const hex = rawColor.trim().replace("#", "");
  if (hex.length !== 6) return "dark";
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.34 ? "light" : "dark";
};

export default function WorkPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [bannerInk, setBannerInk] = useState<"dark" | "light">("dark");
  const lenisRef = useRef<Lenis | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return ALL_PROJECTS;
    return ALL_PROJECTS.filter((item) =>
      item.filterGroups
        ? item.filterGroups.includes(activeCategory)
        : item.filterGroup === activeCategory,
    );
  }, [activeCategory]);

  // Clean alias for scrolling marquee project items
  const marqueeProjects = ALL_PROJECTS;

  // Reset scroll to y=0 synchronously before first paint (overrides :root scroll-behavior: smooth)
  useLayoutEffect(() => {
    const html = document.documentElement;
    const rawBehavior = html.style.scrollBehavior;
    const prevBehavior = rawBehavior === "auto" ? "" : rawBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    const rafId = window.requestAnimationFrame(() => {
      html.style.scrollBehavior = prevBehavior;
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      html.style.scrollBehavior = prevBehavior;
    };
  }, []);

  // Update page title and initialize Lenis smooth scrolling on /work
  useEffect(() => {
    try {
      sessionStorage.setItem("ad_return_from_work", "1");
    } catch {
      // ignore storage errors
    }
    const prevTitle = document.title;
    document.title = "Work — Ashish Dabhi | AI/ML Engineer";

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.7,
    });
    lenis.scrollTo(0, { immediate: true, force: true });

    const w = window as unknown as LenisWindow;
    lenisRef.current = lenis;
    w.__lenisInstance = lenis;
    w.lenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      document.title = prevTitle || DEFAULT_DOCUMENT_TITLE;
      window.cancelAnimationFrame(rafId);
      if (w.__lenisInstance === lenis) w.__lenisInstance = null;
      if (w.lenis === lenis) w.lenis = null;
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  // Keep Lenis bounds synced after project filter transitions
  useEffect(() => {
    lenisRef.current?.resize();
  }, [filteredProjects.length]);

  // Track --accentColor changes to keep CTA banner ink WCAG-legible across presets
  useEffect(() => {
    const syncBannerInk = () => {
      const accent = getComputedStyle(document.documentElement)
        .getPropertyValue("--accentColor")
        .trim();
      if (accent.startsWith("#")) {
        setBannerInk(getContrastOnHex(accent));
      }
    };
    syncBannerInk();
    const observer = new MutationObserver(syncBannerInk);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style", "data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  // Pause Lenis and lock body scroll while project modal is open (clears overflow & overflowY for iOS Safari)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      document.body.style.overflow = "hidden";
      lenisRef.current?.stop();
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.overflowY = "";
      lenisRef.current?.start();
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.overflowY = "";
      lenisRef.current?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const navigateHomeSection = (scrollTo?: string) => {
    navigate("/", { state: { skipLoader: true, scrollTo } });
  };

  return (
    <div className="wp-page">
      <Navbar />
      <SocialIcons />
      <GreoButton />

      <main className="main-body main-active wp-main">
        <div className="wp-intro-stage">
          <div className="wp-hero-glow" aria-hidden="true" />

          {/* ── Editorial Hero ───────────────────────────────────── */}
          <section className="wp-hero" aria-label="Portfolio work introduction">
            <div className="wp-shell">
              <nav className="wp-breadcrumb" aria-label="Breadcrumb">
                <button
                  type="button"
                  className="wp-breadcrumb-btn"
                  onClick={() => navigateHomeSection()}
                >
                  ASHISH DABHI
                </button>
                <span aria-hidden="true">/</span>
                <span className="wp-breadcrumb-current">WORK</span>
              </nav>

              <p className="wp-eyebrow">
                AI, MACHINE LEARNING &amp; FULL-STACK PORTFOLIO
              </p>

              <h1 className="wp-hero-title">
                Selected <span className="wp-hero-serif">engineering</span>{" "}
                projects.
              </h1>

              <p className="wp-hero-sub">
                Production AI systems, computer vision pipelines, offline RAG
                assistants and full-stack platforms built for real teams. Click a
                project to explore its architecture.
              </p>
            </div>
          </section>

          {/* ── Seamless Horizontal Marquee Strip ───────────────── */}
          <section className="wp-marquee-band" aria-label="Project highlights">
            <div className="wp-marquee-viewport">
              <div className="wp-marquee-track">
                {[0, 1].map((loopIndex) => (
                  <div
                    key={loopIndex}
                    className="wp-marquee-group"
                    aria-hidden={loopIndex === 1}
                  >
                    {marqueeProjects.map((project, idx) => (
                      <span
                        key={`${loopIndex}-${project.id}-${idx}`}
                        className="wp-marquee-item"
                      >
                        <button
                          type="button"
                          className="wp-marquee-label"
                          data-cursor="pointer"
                          tabIndex={loopIndex === 1 ? -1 : undefined}
                          aria-label={`Inspect ${project.title}`}
                          onClick={() => setSelectedProject(project)}
                        >
                          {project.title}
                        </button>
                        <svg
                          className="wp-marquee-star"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="M12 1C13.1 7 17 10.9 23 12C17 13.1 13.1 17 12 23C10.9 17 7 13.1 1 12C7 10.9 10.9 7 12 1Z"
                            fill="currentColor"
                          />
                        </svg>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* ── Filter Bar + Staggered 2-Column Editorial Grid ──── */}
        <section className="wp-showcase" aria-label="All projects">
          <div className="wp-shell">
            <div
              className="wp-filters"
              role="tablist"
              aria-label="Filter projects by discipline"
            >
              {WORK_CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`wp-filter-pill ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveCategory(category)}
                    data-cursor="pointer"
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="wp-grid" key={activeCategory}>
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  className="wp-card"
                  role="button"
                  tabIndex={0}
                  data-cursor="pointer"
                  aria-label={`View details for ${project.title}`}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: Math.min(index * 0.045, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="wp-card-media">
                    <span className="wp-card-pill">{project.category}</span>
                    {project.mockup ? (
                      <WorkCardVisual variant={project.mockup} />
                    ) : project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        draggable={false}
                        className="wp-card-img"
                      />
                    ) : null}
                  </div>

                  <div className="wp-card-meta">
                    <div className="wp-card-head">
                      <h2 className="wp-card-title">{project.title}</h2>
                      <span className="wp-card-index">{project.num}</span>
                    </div>
                    <p className="wp-card-tagline">{project.tagline}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Full-Width Accent Conversion Banner ──────────────── */}
        <section
          className="wp-cta-banner"
          data-banner-ink={bannerInk}
          aria-label="Start a project"
        >
          <div className="wp-cta-watermark" aria-hidden="true">
            <div className="wp-cta-watermark-track">
              {[0, 1].map((loopIdx) => (
                <span key={loopIdx} className="wp-cta-watermark-group">
                  Your project &nbsp;·&nbsp; Let&apos;s talk &nbsp;·&nbsp; Build
                  next &nbsp;·&nbsp;&nbsp;
                </span>
              ))}
            </div>
          </div>
          <div className="wp-shell wp-cta-shell">
            <div className="wp-cta-copy">
              <h2 className="wp-cta-title">
                Your project
                <br />
                could be next.
              </h2>
              <p className="wp-cta-sub">
                Tell me about your idea or AI bottleneck and I&apos;ll show you
                how to bring it to production.
              </p>
            </div>

            <button
              type="button"
              className="wp-cta-btn"
              data-cursor="disable"
              onClick={() => navigateHomeSection("#contact-form")}
            >
              <span className="wp-cta-btn__text">Start a project</span>
              <span className="wp-cta-btn__icon" aria-hidden="true">
                <span className="wp-cta-arrow-track">
                  <svg
                    className="wp-cta-arrow wp-cta-arrow--front"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                  <svg
                    className="wp-cta-arrow wp-cta-arrow--back"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </span>
            </button>
          </div>
        </section>

        <Footer />
      </main>

      {/* ── Project Detail Modal (portaled directly to document.body for Safari fixed viewport accuracy) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                className="wp-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setSelectedProject(null)}
              >
                <motion.div
                  className="wp-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="wp-modal-title"
                  data-lenis-prevent="true"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="wp-modal-header">
                    <div className="wp-modal-kicker">
                      <span>{selectedProject.num}</span>
                      <span>/</span>
                      <span>{selectedProject.category}</span>
                      <span>·</span>
                      <span>{selectedProject.year}</span>
                    </div>
                    <button
                      type="button"
                      className="wp-modal-close"
                      aria-label="Close project details"
                      onClick={() => setSelectedProject(null)}
                      data-cursor="pointer"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="wp-modal-scroll" data-lenis-prevent="true">
                    <div className="wp-modal-media">
                      {selectedProject.mockup ? (
                        <WorkCardVisual variant={selectedProject.mockup} />
                      ) : selectedProject.image ? (
                        <img
                          src={selectedProject.image}
                          alt={`${selectedProject.title} interface preview`}
                          className="wp-modal-img"
                        />
                      ) : null}
                    </div>

                    <div className="wp-modal-body">
                      <div className="wp-modal-title-row">
                        <h2 id="wp-modal-title" className="wp-modal-title">
                          {selectedProject.title}
                        </h2>
                        <span className="wp-modal-metric">
                          {selectedProject.metric}
                        </span>
                      </div>

                      <p className="wp-modal-desc">{selectedProject.description}</p>

                      <div className="wp-modal-highlights">
                        <h3>KEY ENGINEERING HIGHLIGHTS</h3>
                        <ul>
                          {selectedProject.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="wp-modal-tools">
                        {selectedProject.tools.map((tool) => (
                          <span key={tool} className="wp-modal-tool">
                            {tool}
                          </span>
                        ))}
                      </div>

                      <div
                        className="wp-modal-actions"
                        data-banner-ink={bannerInk}
                      >
                        <a
                          href={selectedProject.link}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="wp-modal-btn wp-modal-btn--secondary"
                          data-cursor="pointer"
                        >
                          <span className="wp-modal-btn__label">
                            <svg
                              className="wp-modal-btn__gh"
                              width="24"
                              height="24"
                              viewBox="1.75 1.75 20.5 20.5"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                            </svg>
                            <span>View on GitHub</span>
                          </span>
                          <span className="wp-modal-btn__icon" aria-hidden="true">
                            <span className="wp-cta-arrow-track">
                              <svg
                                className="wp-modal-arrow wp-modal-arrow--diag-front"
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <line x1="7" y1="17" x2="17" y2="7" />
                                <polyline points="8 7 17 7 17 16" />
                              </svg>
                              <svg
                                className="wp-modal-arrow wp-modal-arrow--diag-back"
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <line x1="7" y1="17" x2="17" y2="7" />
                                <polyline points="8 7 17 7 17 16" />
                              </svg>
                            </span>
                          </span>
                        </a>
                        <button
                          type="button"
                          className="wp-modal-btn wp-modal-btn--primary"
                          data-cursor="pointer"
                          onClick={() => {
                            setSelectedProject(null);
                            navigateHomeSection("#contact-form");
                          }}
                        >
                          <span className="wp-modal-btn__label">
                            Discuss a similar project
                          </span>
                          <span className="wp-modal-btn__icon" aria-hidden="true">
                            <span className="wp-cta-arrow-track">
                              <svg
                                className="wp-cta-arrow wp-cta-arrow--front"
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                              </svg>
                              <svg
                                className="wp-cta-arrow wp-cta-arrow--back"
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                              </svg>
                            </span>
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
