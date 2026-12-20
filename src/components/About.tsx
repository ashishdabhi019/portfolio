import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoading } from "../context/LoadingProvider";
import "./styles/About.css";

gsap.registerPlugin(ScrollTrigger);

interface StatementToken {
  text: string;
  accent?: boolean;
}

const STATEMENT_TOKENS: StatementToken[] = [
  { text: "An" },
  { text: "AI/ML" },
  { text: "and" },
  { text: "full-stack" },
  { text: "engineer" },
  { text: "with" },
  { text: "2+" },
  { text: "years" },
  { text: "turning" },
  { text: "applied" },
  { text: "research" },
  { text: "into" },
  { text: "live" },
  { text: "products." },
  { text: "Blending" },
  { text: "agentic" },
  { text: "intelligence," },
  { text: "clean" },
  { text: "APIs," },
  { text: "and" },
  { text: "modern" },
  { text: "interfaces," },
  { text: "committed", accent: true },
  { text: "to" },
  { text: "building" },
  { text: "software" },
  { text: "for" },
  { text: "real" },
  { text: "impact." },
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const { isLoading } = useLoading();

  useEffect(() => {
    if (isLoading) return;
    const sectionEl = sectionRef.current;
    const statementEl = statementRef.current;
    if (!sectionEl || !statementEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const words = Array.from(
      statementEl.querySelectorAll<HTMLElement>(".about-word")
    );
    if (!words.length) return;

    if (prefersReducedMotion) {
      words.forEach((w) => {
        w.style.opacity = "1";
      });
      return;
    }

    let isActive = true;

    const ctx = gsap.context(() => {
      // Explicit timeline (without invalidateOnRefresh) prevents GSAP from resetting
      // future staggered words back to opacity 1 when ScrollTrigger refreshes mid-load.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: statementEl,
          start: "top 86%",
          end: "bottom 54%",
          scrub: 0.35,
        },
      });

      words.forEach((word, index) => {
        const startOpacity = word.dataset.accent === "true" ? 0.58 : 0.3;
        tl.fromTo(
          word,
          { opacity: startOpacity },
          { opacity: 1, duration: 0.5, ease: "none" },
          index * 0.08
        );
      });
    }, sectionEl);

    const rafId = window.requestAnimationFrame(() => {
      if (isActive) {
        ScrollTrigger.refresh();
      }
    });

    document.fonts?.ready?.then(() => {
      if (isActive) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      isActive = false;
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [isLoading]);

  return (
    <section
      ref={sectionRef}
      className="about-section"
      id="about"
      aria-label="About me"
    >
      <div className="about-inner">
        <div className="about-eyebrow">
          <span className="about-eyebrow-index">(01)</span>
          <span className="about-eyebrow-line" aria-hidden="true" />
          <span className="about-eyebrow-label">GET TO KNOW ME</span>
        </div>

        <p ref={statementRef} className="about-statement">
          {STATEMENT_TOKENS.map((token, index) => (
            <span key={`${token.text}-${index}`}>
              {token.accent ? (
                <em
                  className="about-word about-word--accent"
                  data-accent="true"
                >
                  {token.text}
                </em>
              ) : (
                <span className="about-word">{token.text}</span>
              )}
              {index < STATEMENT_TOKENS.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default About;
