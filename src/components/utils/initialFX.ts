import gsap from "gsap";

export function initialFX(options?: { preserveScroll?: boolean }) {
  if (!options?.preserveScroll) {
    window.scrollTo(0, 0);
  }

  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
  document.body.style.overflowY = "";
  document.body.style.touchAction = "";
  document.getElementsByTagName("main")[0]?.classList.add("main-active");
  document.body.style.removeProperty("background-color");

  const lenis =
    (
      window as unknown as {
        __lenisInstance?: {
          start?: () => void;
          scrollTo?: (target: number, opts?: { immediate?: boolean }) => void;
        };
        lenis?: {
          start?: () => void;
          scrollTo?: (target: number, opts?: { immediate?: boolean }) => void;
        };
      }
    ).__lenisInstance ||
    (
      window as unknown as {
        lenis?: {
          start?: () => void;
          scrollTo?: (target: number, opts?: { immediate?: boolean }) => void;
        };
      }
    ).lenis;

  if (lenis && typeof lenis.start === "function") {
    if (!options?.preserveScroll) {
      lenis.scrollTo?.(0, { immediate: true });
    }
    lenis.start();
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    gsap.set(".hero-stagger", { opacity: 1, y: 0, clearProps: "opacity,transform" });
    gsap.set(".hero-visual-stage", { opacity: 1, clearProps: "opacity" });
    return;
  }

  gsap.fromTo(
    ".hero-visual-stage",
    { opacity: 0 },
    { opacity: 1, duration: 0.9, ease: "power2.out", clearProps: "opacity" }
  );

  gsap.fromTo(
    ".hero-stagger",
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.06,
      clearProps: "opacity,transform",
    }
  );
}
