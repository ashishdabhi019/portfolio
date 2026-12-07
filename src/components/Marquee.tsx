import { useEffect, useRef, useState } from "react";
import {
  useAnimationFrame,
  useScroll,
  useSpring,
  useVelocity,
} from "framer-motion";
import "./styles/Marquee.css";

type WordVariant = "outline" | "solid" | "accent";

interface MarqueeItem {
  label: string;
  variant: WordVariant;
}

const TOP_ROW_ITEMS: MarqueeItem[] = [
  { label: "Engineering", variant: "outline" },
  { label: "AI", variant: "solid" },
  { label: "Design", variant: "accent" },
  { label: "Automation", variant: "outline" },
  { label: "RAG", variant: "solid" },
  { label: "Full-Stack", variant: "accent" },
  { label: "Agents", variant: "outline" },
  { label: "Edge AI", variant: "solid" },
  { label: "Vision", variant: "accent" },
];

const BOTTOM_ROW_ITEMS: MarqueeItem[] = [
  { label: "Design", variant: "solid" },
  { label: "Automation", variant: "accent" },
  { label: "AI", variant: "outline" },
  { label: "Vision", variant: "solid" },
  { label: "Engineering", variant: "accent" },
  { label: "Agents", variant: "outline" },
  { label: "Full-Stack", variant: "solid" },
  { label: "RAG", variant: "accent" },
  { label: "Edge AI", variant: "outline" },
];

const SparkleIcon = () => (
  <svg
    className="dm-sparkle"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0.5Q13.5 10.5 23.5 12Q13.5 13.5 12 23.5Q10.5 13.5 0.5 12Q10.5 10.5 12 0.5Z" />
  </svg>
);

interface MarqueeRowProps {
  items: MarqueeItem[];
  direction: -1 | 1;
  baseSpeed?: number;
  isSectionInView: boolean;
  prefersReducedMotion: boolean;
  smoothVelocity: ReturnType<typeof useSpring>;
}

function wrapOffset(value: number, setWidth: number): number {
  let wrapped = value % setWidth;
  if (wrapped > 0) wrapped -= setWidth;
  if (wrapped <= -setWidth) wrapped += setWidth;
  return wrapped;
}

const MarqueeRow = ({
  items,
  direction,
  baseSpeed = 52,
  isSectionInView,
  prefersReducedMotion,
  smoothVelocity,
}: MarqueeRowProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const setWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const viewportWidthRef = useRef(
    typeof window !== "undefined" ? window.innerWidth : 1024,
  );
  const mobileBoostRef = useRef(0);

  // Repeat 2 cycles inside one set so even ultrawide screens stay seamlessly populated
  const repeatedSet = [...items, ...items];

  useEffect(() => {
    const setEl = setRef.current;
    if (!setEl) return;

    const measure = () => {
      viewportWidthRef.current = window.innerWidth;
      const w = setEl.getBoundingClientRect().width;
      if (w > 0) {
        setWidthRef.current = w;
        if (offsetRef.current === 0 && direction === 1) {
          offsetRef.current = -w * 0.5;
        }
      }
    };

    measure();
    if (document.fonts) {
      void document.fonts.ready.then(measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(setEl);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [direction]);

  useAnimationFrame((_time, delta) => {
    const track = trackRef.current;
    const setWidth = setWidthRef.current;
    if (!track || setWidth <= 0 || !isSectionInView || prefersReducedMotion) {
      return;
    }

    const dt = Math.min(delta, 48) / 1000;
    const lenisVel =
      Math.abs(
        (
          window as unknown as {
            __lenisInstance?: { velocity?: number };
          }
        ).__lenisInstance?.velocity ?? 0,
      ) * 58;
    const scrollSpeed = Math.max(Math.abs(smoothVelocity.get()), lenisVel);

    // Keep tablet and desktop behavior unchanged; damp and cap mobile scroll speed
    const isPhone = viewportWidthRef.current <= 767;
    let responsiveBase = baseSpeed;
    let speedMultiplier: number;

    if (isPhone) {
      responsiveBase = baseSpeed * 0.45;
      const targetBoost = Math.min(2.8, scrollSpeed / 320);
      const easeRate = targetBoost > mobileBoostRef.current ? 10 : 4.5;
      mobileBoostRef.current +=
        (targetBoost - mobileBoostRef.current) * Math.min(1, dt * easeRate);
      speedMultiplier = 1 + mobileBoostRef.current;
    } else {
      mobileBoostRef.current = 0;
      // Smooth responsive acceleration when scrolling fast
      speedMultiplier = 1 + Math.min(10, scrollSpeed / 120);
    }

    offsetRef.current = wrapOffset(
      offsetRef.current + direction * responsiveBase * speedMultiplier * dt,
      setWidth,
    );

    track.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`;
  });

  const renderSet = (isClone: boolean) => (
    <div
      ref={isClone ? undefined : setRef}
      className="dm-marquee-set"
      aria-hidden={isClone}
    >
      {repeatedSet.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="dm-marquee-token">
          <span className={`dm-word dm-word--${item.variant}`}>
            {item.label}
          </span>
          <SparkleIcon />
        </span>
      ))}
    </div>
  );

  return (
    <div className="dm-marquee-viewport" aria-hidden="true">
      <div ref={trackRef} className="dm-marquee-track">
        {renderSet(false)}
        {renderSet(true)}
      </div>
    </div>
  );
};

const Marquee = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isSectionInView, setIsSectionInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 300,
    mass: 0.4,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsSectionInView(entry.isIntersecting),
      { threshold: 0, rootMargin: "120px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCapabilitiesScroll = () => {
    const lenis = (
      window as unknown as {
        __lenisInstance?: {
          scrollTo: (
            target: string | number | HTMLElement,
            options?: { offset?: number; immediate?: boolean },
          ) => void;
        };
      }
    ).__lenisInstance;

    const target = document.getElementById("whatido");
    if (lenis && target) {
      lenis.scrollTo(target, { offset: 0, immediate: false });
      return;
    }
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      className="dm-section"
      aria-label="Core engineering disciplines"
    >
      {/* Top Capability Callout Strip */}
      <div className="dm-header-bar">
        <div className="dm-header-inner">
          <div className="dm-header-copy">
            <h3 className="dm-header-title">
              Bring the part of your product you want to build smarter.
            </h3>
            <p className="dm-header-sub">
              Explore core capabilities across AI agents, RAG systems, edge
              vision, and full-stack software.
            </p>
          </div>

          <button
            type="button"
            className="dm-header-btn"
            onClick={handleCapabilitiesScroll}
            data-cursor="disable"
          >
            <span className="dm-header-btn__text">Why work with me?</span>
          </button>
        </div>
      </div>

      {/* Dual Counter-Moving Kinetic Typography Marquee */}
      <div className="dm-stage">
        <MarqueeRow
          items={TOP_ROW_ITEMS}
          direction={-1}
          baseSpeed={185}
          isSectionInView={isSectionInView}
          prefersReducedMotion={prefersReducedMotion}
          smoothVelocity={smoothVelocity}
        />
        <MarqueeRow
          items={BOTTOM_ROW_ITEMS}
          direction={1}
          baseSpeed={185}
          isSectionInView={isSectionInView}
          prefersReducedMotion={prefersReducedMotion}
          smoothVelocity={smoothVelocity}
        />
      </div>
    </section>
  );
};

export default Marquee;
