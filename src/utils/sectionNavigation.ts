/**
 * Shared navigation scrolling, viewport clearance, and scroll-spy helpers
 * so desktop, tablet, and mobile links always land cleanly without cutting
 * headings behind the floating navbar or exposing previous sections.
 */

export interface LenisController {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { duration?: number; offset?: number; immediate?: boolean; force?: boolean },
  ) => void;
  start?: () => void;
  stop?: () => void;
  resize?: () => void;
  on?: (event: string, cb: () => void) => void;
  off?: (event: string, cb: () => void) => void;
}

type LenisWindow = Omit<Window, "lenis"> & {
  __lenisInstance?: LenisController | null;
  lenis?: LenisController | null;
};

export function getLenisController(): LenisController | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as LenisWindow;
  const candidate = w.__lenisInstance || w.lenis;
  return candidate && typeof candidate.scrollTo === "function" ? candidate : null;
}

/** Unlock document scroll immediately when leaving full-screen overlays */
export function clearDocumentScrollLock(): void {
  if (typeof document === "undefined") return;
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
  document.body.style.overflowY = "";
  document.body.style.touchAction = "";
}

function isTouchPrimaryViewport(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  const coarse =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;
  const touchUA = /iP(ad|hone|od)|Android/i.test(navigator.userAgent);
  return coarse || touchUA;
}

let activeOverlayLockCount = 0;

/**
 * Lock underlying portfolio scrolling while an overlay/drawer is open without forcing
 * `body { overflow: hidden }` on mobile Safari, preserving native edge-to-edge full-screen bars.
 */
export function acquireOverlayScrollLock(): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  activeOverlayLockCount += 1;
  getLenisController()?.stop?.();

  const useTouchContainment = isTouchPrimaryViewport();
  let touchStartY = 0;

  const onTouchStart = (e: TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartY = e.touches[0].clientY;
    }
  };

  const onTouchMove = (e: TouchEvent) => {
    if (e.touches.length > 1) return;
    const target = e.target as Element | null;
    const scroller = target?.closest<HTMLElement>("[data-overlay-scroll], textarea");
    if (!scroller) {
      if (e.cancelable) e.preventDefault();
      return;
    }

    const scrollable = scroller.scrollHeight > scroller.clientHeight + 1;
    if (!scrollable) {
      if (e.cancelable) e.preventDefault();
      return;
    }

    const currentY = e.touches[0].clientY;
    const deltaY = currentY - touchStartY;
    const atTop = scroller.scrollTop <= 0;
    const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;

    if ((atTop && deltaY > 0) || (atBottom && deltaY < 0)) {
      if (e.cancelable) e.preventDefault();
    }
  };

  if (useTouchContainment) {
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchmove", onTouchMove, { passive: false });
  } else {
    document.body.style.overflow = "hidden";
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;

    if (useTouchContainment) {
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchmove", onTouchMove);
    }

    activeOverlayLockCount = Math.max(0, activeOverlayLockCount - 1);
    if (activeOverlayLockCount === 0) {
      clearDocumentScrollLock();
      getLenisController()?.start?.();
    }
  };
}

/**
 * Measure effective scrolled floating navbar clearance for the active viewport.
 * Falls back cleanly to responsive breakpoint heights when the navbar is still at y = 0.
 */
export function getScrolledNavBottom(): number {
  if (typeof window === "undefined") return 76;
  const w = window.innerWidth;
  const nav = document.querySelector<HTMLElement>(".nf-nav");
  if (nav && nav.classList.contains("nf-nav--scrolled")) {
    const inner = nav.querySelector<HTMLElement>(".nf-nav__inner");
    const rect = (inner || nav).getBoundingClientRect();
    if (rect.height > 0 && rect.bottom > 0 && rect.bottom < 120) {
      return Math.ceil(rect.bottom);
    }
  }
  if (w > 1050) return 76; // 16px top + 60px pill
  if (w > 1000) return 62; // 12px top + 50px pill
  if (w > 600) return 64; // 12px top + 52px pill
  return 65; // 10px top + 55px pill
}

/**
 * Compute optimal scroll offset for a target element so:
 * - Sections with full-screen sticky stages (`#work` desktop) lock cleanly at top = 0.
 * - Sections whose own padding-top already clears the floating navbar align flush at offset = 0
 *   (no leftover slice from the previous section above).
 * - Tighter layouts add only the exact missing pixels needed below the pill navbar.
 */
export function getOptimalSectionOffset(targetEl: HTMLElement): number {
  if (typeof window === "undefined") return 0;

  if (
    targetEl.id === "work" &&
    targetEl.querySelector(".work-pin-stage") &&
    window.innerWidth >= 1024 &&
    !(window.innerHeight > window.innerWidth && window.innerWidth <= 1050)
  ) {
    return 0;
  }

  const style = window.getComputedStyle(targetEl);
  const paddingTop = Number.parseFloat(style.paddingTop) || 0;
  const navBottom = getScrolledNavBottom();
  const desiredClearance = navBottom + 16;

  if (paddingTop >= desiredClearance) {
    return 0;
  }

  return Math.round(paddingTop - desiredClearance);
}

/** Smoothly scroll to the top of the page or a section selector with Lenis + native fallback */
export function scrollToSection(
  href: string,
  options?: { duration?: number; immediate?: boolean; delayMs?: number },
): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const duration = options?.duration ?? 1.05;
  const immediate = options?.immediate ?? false;
  const delayMs = options?.delayMs ?? 0;

  clearDocumentScrollLock();
  const lenis = getLenisController();
  lenis?.start?.();

  const runScroll = () => {
    clearDocumentScrollLock();
    const activeLenis = getLenisController();
    activeLenis?.start?.();
    activeLenis?.resize?.();

    if (!href || href === "#" || href === "#landingDiv") {
      if (activeLenis) {
        activeLenis.scrollTo(0, { duration, immediate, force: true });
      } else {
        window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
      }
      return;
    }

    const targetEl = document.querySelector<HTMLElement>(href);
    if (!targetEl) return;

    const offset = getOptimalSectionOffset(targetEl);
    if (activeLenis) {
      activeLenis.scrollTo(targetEl, { duration, offset, immediate, force: true });
    } else {
      const targetY = Math.max(
        0,
        targetEl.getBoundingClientRect().top + window.scrollY + offset,
      );
      window.scrollTo({ top: targetY, behavior: immediate ? "auto" : "smooth" });
    }
  };

  if (delayMs > 0) {
    window.setTimeout(() => {
      window.requestAnimationFrame(runScroll);
    }, delayMs);
  } else {
    window.requestAnimationFrame(runScroll);
  }
}

const HOME_SPY_SECTIONS: ReadonlyArray<{ id: string; href: string }> = [
  { id: "about", href: "#about" },
  { id: "whatido", href: "#whatido" },
  { id: "career", href: "#career" },
  { id: "work", href: "#work" },
  { id: "contact-form", href: "#contact-form" },
  { id: "contact", href: "#contact-form" },
];

/**
 * Determine which portfolio section is currently active in the viewport based on live DOM bounds
 * rather than assuming navbar link order equals vertical DOM order.
 */
export function resolveActiveSectionHref(): string {
  if (typeof window === "undefined" || typeof document === "undefined") return "#";

  const scrollY = window.scrollY || window.pageYOffset || 0;
  const docHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body.scrollHeight,
  );
  const vh = window.innerHeight || 800;

  if (scrollY <= 40) {
    return "#";
  }

  // Near bottom -> highlight Contact cleanly (covers Footer & bottom of ContactForm)
  if (scrollY + vh >= docHeight - 64) {
    return "#contact-form";
  }

  const triggerY = getScrolledNavBottom() + Math.round(vh * 0.28);

  const candidates: Array<{ top: number; href: string }> = [];
  for (const entry of HOME_SPY_SECTIONS) {
    const el = document.getElementById(entry.id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.height === 0 && rect.width === 0) continue;
    candidates.push({ top: rect.top, href: entry.href });
  }

  if (candidates.length === 0) return "#";

  // Sort strictly by vertical screen position ascending so DOM order never misleads
  candidates.sort((a, b) => a.top - b.top);

  let active = "#";
  for (const item of candidates) {
    if (item.top <= triggerY) {
      active = item.href;
    } else {
      break;
    }
  }
  return active;
}
