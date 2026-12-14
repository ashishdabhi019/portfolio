import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./styles/Navbar.css";
import { applyCursorAccent } from "../utils/cursor";
import {
  clearDocumentScrollLock,
  getLenisController,
  resolveActiveSectionHref,
  scrollToSection,
} from "../utils/sectionNavigation";

/* ─── nav sections ─────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#whatido" },
  { label: "Work", href: "#work" },
  { label: "Career", href: "#career" },
  { label: "Contact", href: "#contact-form" },
];

const MOBILE_LINKS = [
  { num: "01", label: "Home", href: "#" },
  { num: "02", label: "About", href: "#about" },
  { num: "03", label: "Skills", href: "#whatido" },
  { num: "04", label: "Work", href: "#work" },
  { num: "05", label: "Career", href: "#career" },
  { num: "06", label: "Contact", href: "#contact-form" },
];

const ACCENT_COLORS = [
  { label: "Orange", hex: "#F97316" },
  { label: "Purple", hex: "#7F61F4" },
  { label: "Cyan", hex: "#2AD4ED" },
  { label: "Green", hex: "#03A062" },
  { label: "Red", hex: "#C71C34" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isWorkPage = pathname === "/work" || pathname.startsWith("/work/");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [overlayRendered, setOverlayRendered] = useState(false);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState<"Dark" | "Light" | "Auto">(
    "Dark",
  );
  const [activeAccent, setActiveAccent] = useState<string>("#F97316");
  const [activeSection, setActiveSection] = useState<string>("#");

  const popoverRef = useRef<HTMLDivElement>(null);
  const ticking = useRef(false);
  const pendingScrollTargetRef = useRef<{ href: string; until: number } | null>(null);

  /* ── theme handling (Dark / Light / Auto) with smooth switching ── */
  const applyResolvedTheme = (resolved: "dark" | "light") => {
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.style.colorScheme = resolved;
    document.body.style.removeProperty("background-color");
  };

  const handleThemeChange = (theme: "Dark" | "Light" | "Auto") => {
    setActiveTheme(theme);
    const themeKey = theme.toLowerCase();
    try {
      localStorage.setItem("portfolio_theme", themeKey);
    } catch {
      // ignore local storage restrictions
    }

    if (theme === "Auto") {
      document.documentElement.setAttribute("data-theme-setting", "auto");
      const systemLight =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: light)").matches;
      applyResolvedTheme(systemLight ? "light" : "dark");
    } else {
      document.documentElement.setAttribute(
        "data-theme-setting",
        themeKey,
      );
      applyResolvedTheme(theme === "Light" ? "light" : "dark");
    }
  };

  /* ── initialize theme from localStorage or system on mount ───── */
  useEffect(() => {
    let savedRaw: string | null = null;
    try {
      savedRaw = localStorage.getItem("portfolio_theme");
    } catch {
      savedRaw = null;
    }
    const normalized = (savedRaw || "auto").toLowerCase();
    const initial: "Dark" | "Light" | "Auto" =
      normalized === "light"
        ? "Light"
        : normalized === "auto"
          ? "Auto"
          : "Dark";
    setActiveTheme(initial);

    let savedAccent = "#F97316";
    try {
      const sessionAccent = sessionStorage.getItem("portfolio_accent");
      if (sessionAccent) {
        savedAccent = sessionAccent;
      } else {
        localStorage.removeItem("portfolio_accent");
      }
    } catch {
      savedAccent = "#F97316";
    }
    setActiveAccent(savedAccent);
    document.documentElement.style.setProperty("--accentColor", savedAccent);
    document.documentElement.style.setProperty("--accent", savedAccent);
    document.documentElement.style.setProperty(
      "--accentColorLight",
      savedAccent === "#F97316" ? "#FB923C" : savedAccent,
    );
    document.documentElement.style.setProperty("--theme-accent", savedAccent);
    document.documentElement.style.setProperty("--cta-bg", savedAccent);
    applyCursorAccent(savedAccent);
    window.dispatchEvent(
      new CustomEvent("accentColorChange", { detail: savedAccent })
    );

    if (initial === "Auto") {
      document.documentElement.setAttribute("data-theme-setting", "auto");
      const systemLight =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: light)").matches;
      applyResolvedTheme(systemLight ? "light" : "dark");
    } else {
      document.documentElement.setAttribute(
        "data-theme-setting",
        normalized,
      );
      applyResolvedTheme(initial === "Light" ? "light" : "dark");
    }

    const mql = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = (e: MediaQueryListEvent) => {
      let cur = "dark";
      try {
        cur = (localStorage.getItem("portfolio_theme") || "auto").toLowerCase();
      } catch {
        cur = "dark";
      }
      if (cur === "auto") {
        applyResolvedTheme(e.matches ? "light" : "dark");
      }
    };
    mql.addEventListener("change", onSystemChange);
    return () => mql.removeEventListener("change", onSystemChange);
  }, []);

  /* ── handle accent color selection ──────────────────────────── */
  const handleAccentChange = (hex: string) => {
    setActiveAccent(hex);
    try {
      sessionStorage.setItem("portfolio_accent", hex);
    } catch {
      // ignore
    }
    document.documentElement.style.setProperty("--accentColor", hex);
    document.documentElement.style.setProperty("--accent", hex);
    document.documentElement.style.setProperty(
      "--accentColorLight",
      hex === "#F97316" ? "#FB923C" : hex,
    );
    document.documentElement.style.setProperty("--theme-accent", hex);
    document.documentElement.style.setProperty("--cta-bg", hex);
    applyCursorAccent(hex);
    window.dispatchEvent(
      new CustomEvent("accentColorChange", { detail: hex })
    );
  };

  /* ── close desktop popover on outside click or escape key ─────── */
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setThemeOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setThemeOpen(false);
      }
    };
    if (themeOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [themeOpen]);

  /* ── scroll: transparent at top → frosted-glass & accurate scroll-spy ── */
  /* navbar NEVER hides — always stays visible                       */
  useEffect(() => {
    const syncNavScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (isWorkPage) {
        setActiveSection("#work");
        return;
      }

      const pending = pendingScrollTargetRef.current;
      if (pending && Date.now() < pending.until) {
        setActiveSection(pending.href);
        return;
      }
      pendingScrollTargetRef.current = null;
      setActiveSection(resolveActiveSectionHref());
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        syncNavScrollState();
        ticking.current = false;
      });
    };

    const onUserScrollIntent = () => {
      pendingScrollTargetRef.current = null;
    };

    syncNavScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("wheel", onUserScrollIntent, { passive: true });
    window.addEventListener("touchstart", onUserScrollIntent, { passive: true });

    const lenis = getLenisController();
    lenis?.on?.("scroll", onScroll);

    const lateSync = window.setTimeout(syncNavScrollState, 300);

    return () => {
      window.clearTimeout(lateSync);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", onUserScrollIntent);
      window.removeEventListener("touchstart", onUserScrollIntent);
      lenis?.off?.("scroll", onScroll);
    };
  }, [isWorkPage, pathname]);

  /* ── lock body scroll smoothly while mobile menu is open ── */
  useEffect(() => {
    const lenis = getLenisController();
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop?.();
    } else {
      clearDocumentScrollLock();
      lenis?.start?.();
    }
    return () => {
      clearDocumentScrollLock();
      getLenisController()?.start?.();
    };
  }, [menuOpen]);

  /* ── keep closed mobile overlay unrendered (display: none) for Safari edge transparency ── */
  useEffect(() => {
    if (menuOpen) {
      setOverlayRendered(true);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setOverlayVisible(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    } else {
      setOverlayVisible(false);
      const t = window.setTimeout(() => setOverlayRendered(false), 370);
      return () => clearTimeout(t);
    }
  }, [menuOpen]);

  /* ── auto-close mobile menu if resized to desktop/tablet ────── */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1000 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen]);

  /* ── smooth scroll helper ────────────────────────────────────── */
  const scrollTo = (href: string, fromMobileMenu = false) => {
    setMenuOpen(false);
    clearDocumentScrollLock();

    if (isWorkPage) {
      if (href === "#work") {
        scrollToSection("#", { duration: 1.05, delayMs: fromMobileMenu ? 40 : 0 });
        return;
      }
      navigate("/", {
        state: {
          skipLoader: true,
          scrollTo: href === "#" ? undefined : href,
        },
      });
      return;
    }

    pendingScrollTargetRef.current = {
      href,
      until: Date.now() + 1250,
    };
    setActiveSection(href);
    scrollToSection(href, {
      duration: 1.05,
      delayMs: fromMobileMenu ? 40 : 0,
    });
  };

  /* ── classes ─────────────────────────────────────────────────── */
  const navCls = [
    "nf-nav",
    scrolled ? "nf-nav--scrolled" : "",
    menuOpen ? "nf-nav--menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {/* ══════════ NAVBAR ══════════ */}
      <nav className={navCls} aria-label="Main navigation" data-cursor="disable">
        <div className="nf-nav__inner" data-cursor="disable">
          {/* ── LEFT: logo ────────────────────────────────────── */}
          <a
            href="#"
            className="nf-logo"
            data-cursor="disable"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#");
            }}
            aria-label="Ashish Dabhi — home"
          >
            {/* Desktop / Tablet: Lettermark + Stacked Name */}
            <div className="nf-logo__desktop">
              {/* Clean AD monogram lettermark with dynamic accent triangle/dot */}
              <div className="nf-logo__badge" aria-hidden="true">
                <svg
                  className="nf-logo__badge-svg"
                  viewBox="0 0 272 151"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {/* Accent Triangle / Dot in dynamic accent color */}
                  <path
                    className="nf-logo__dot"
                    d="M 26 90 L 52 151 H 0 Z"
                    fill="var(--accentColor, #F97316)"
                  />

                  {/* Main AD Lettermark — white in dark theme, black in light theme */}
                  <path
                    className="nf-logo__mark"
                    d="M 63 0 H 98 L 151 122 H 189 C 214 122 234 101 234 75 C 234 49 212 28 184 28 H 150 L 137 0 H 191 C 233 0 267 34 267 75.5 C 267 117 233 151 191 151 H 128 Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>

              {/* Name with swipe-up rolling text hover effect (matching Work, Skills, About) */}
              <div className="nf-logo__text">
                <span className="nf-logo__name">
                  <span className="nf-logo__roll" aria-hidden="true">
                    <span className="nf-logo__roll-text nf-logo__roll-text--front">
                      Ashish <span className="nf-logo__surname">Dabhi</span>
                    </span>
                    <span className="nf-logo__roll-text nf-logo__roll-text--bottom">
                      Ashish <span className="nf-logo__surname">Dabhi</span>
                    </span>
                  </span>
                  <span className="nf-sr-only">Ashish Dabhi</span>
                </span>
              </div>
            </div>

            {/* Mobile (≤ 834px): AD lettermark only — no text */}
            <div className="nf-logo__mobile" aria-hidden="true">
              <svg
                className="nf-logo__badge-svg"
                viewBox="0 0 272 151"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Accent Triangle / Dot in dynamic accent color */}
                <path
                  className="nf-logo__dot"
                  d="M 26 90 L 52 151 H 0 Z"
                  fill="var(--accentColor, #F97316)"
                />

                {/* Main AD Lettermark — white in dark theme, black in light theme */}
                <path
                  className="nf-logo__mark"
                  d="M 63 0 H 98 L 151 122 H 189 C 214 122 234 101 234 75 C 234 49 212 28 184 28 H 150 L 137 0 H 191 C 233 0 267 34 267 75.5 C 267 117 233 151 191 151 H 128 Z"
                  fill="#FFFFFF"
                />
              </svg>
            </div>
          </a>

          {/* ── CENTRE: nav links (desktop/tablet ≥ 769px) ────── */}
          <div className="nf-links-wrapper" data-cursor="disable">
            <ul className="nf-links" role="list">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive = isWorkPage && label === "Work";
                return (
                <li key={label}>
                  <a
                    href={href}
                    className={`nf-links__item ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    data-cursor="disable"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(href);
                    }}
                  >
                    <span className="nf-roll-box" aria-hidden="true">
                      <span className="nf-roll-box__text nf-roll-box__text--front">
                        {label}
                      </span>
                      <span className="nf-roll-box__text nf-roll-box__text--bottom">
                        {label}
                      </span>
                    </span>
                    <span className="nf-sr-only">{label}</span>
                  </a>
                </li>
                );
              })}
            </ul>
          </div>

          {/* ── RIGHT: controls ───────────────────────────────── */}
          <div className="nf-controls" data-cursor="disable">
            {/* Theme popover wrapper (desktop/tablet) */}
            <div className="nf-theme-popover-wrap" ref={popoverRef} data-cursor="disable">
              <button
                className={`nf-theme-btn${themeOpen ? " is-active" : ""}`}
                data-cursor="disable"
                aria-label={`Theme & accent settings (Current: ${activeTheme})`}
                aria-expanded={themeOpen}
                aria-haspopup="true"
                title="Theme & accent settings"
                onClick={() => setThemeOpen((v) => !v)}
              >
                {/* half-moon split icon with smooth rotation on toggle */}
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  style={{
                    transform:
                      activeTheme === "Light"
                        ? "rotate(180deg)"
                        : activeTheme === "Auto"
                          ? "rotate(90deg)"
                          : "rotate(0deg)",
                    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path d="M12 2a10 10 0 0 0 0 20V2Z" fill="currentColor" />
                </svg>
                <span className="nf-theme-btn-dot" aria-hidden="true" />
              </button>

              {/* Floating Theme Popover Card on Big Screen */}
              <div
                className={`nf-theme-dropdown${themeOpen ? " is-open" : ""}`}
                role="dialog"
                aria-label="Theme and accent settings"
                data-cursor="disable"
              >
                {/* THEME Section */}
                <div className="nf-popover-section">
                  <div className="nf-popover-title">THEME</div>
                  <div
                    className="nf-theme-switcher"
                    data-active={activeTheme}
                    role="radiogroup"
                    aria-label="Theme selection"
                  >
                    <span className="nf-theme-slider" aria-hidden="true" />
                    {(["Dark", "Light", "Auto"] as const).map((theme) => (
                      <button
                        key={theme}
                        type="button"
                        role="radio"
                        aria-checked={activeTheme === theme}
                        className={`nf-theme-tab${activeTheme === theme ? " is-active" : ""}`}
                        onClick={() => handleThemeChange(theme)}
                      >
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>

                {/* ACCENT Section */}
                <div className="nf-popover-section">
                  <div className="nf-popover-title">ACCENT</div>
                  <div
                    className="nf-accent-row"
                    role="radiogroup"
                    aria-label="Accent color selection"
                  >
                    {ACCENT_COLORS.map(({ label, hex }) => (
                      <button
                        key={label}
                        type="button"
                        role="radio"
                        aria-checked={activeAccent === hex}
                        aria-label={`${label} accent`}
                        className={`nf-accent-swatch${activeAccent === hex ? " is-active" : ""}`}
                        style={{ backgroundColor: hex }}
                        onClick={() => handleAccentChange(hex)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA pill — scrolls to Contact section */}
            <a
              href="#contact-form"
              className="nf-cta"
              data-cursor="disable"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact-form");
              }}
            >
              <span className="nf-cta__text">Let's talk</span>
            </a>

            {/* Mobile hamburger ─ 2 sleek parallel bars */}
            <button
              className={`nf-hamburger${menuOpen ? " nf-hamburger--open" : ""}`}
              data-cursor="disable"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span className="nf-hamburger__bar" />
              <span className="nf-hamburger__bar" />
            </button>
          </div>
        </div>
      </nav>

      {/* ══════════ MOBILE FULL-SCREEN OVERLAY ══════════ */}
      <div
        className={`nf-overlay${overlayVisible ? " nf-overlay--open" : ""}${!overlayRendered ? " nf-overlay--hidden" : ""}`}
        data-cursor="disable"
        data-lenis-prevent="true"
        aria-hidden={!menuOpen}
      >
        {/* backdrop tap-to-close */}
        <div
          className="nf-overlay__backdrop"
          onClick={() => setMenuOpen(false)}
        />

        <div className="nf-overlay__panel">
          {/* Spacer allowing persistent fixed navbar (AD▪ logo, Let's talk CTA, ✕ button) to sit cleanly on top */}
          <div className="nf-overlay__spacer" aria-hidden="true" />

          {/* Large numbered navigation links list with divider lines */}
          <nav className="nf-overlay__links" aria-label="Mobile navigation">
            {MOBILE_LINKS.map(({ num, label, href }, i) => {
              const isMobileActive = isWorkPage
                ? label === "Work"
                : activeSection === href;
              return (
              <div
                key={label}
                className="nf-overlay__row"
                style={{ animationDelay: `${i * 45}ms` }}
              >
                <div className="nf-overlay__item">
                  <a
                    href={href}
                    className={`nf-overlay__link${isMobileActive ? " is-active" : ""}`}
                    aria-current={isMobileActive ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(href, true);
                    }}
                  >
                    <span className="nf-overlay__num">{num}</span>
                    <span className="nf-overlay__label">{label}</span>
                  </a>
                </div>
              </div>
              );
            })}
          </nav>

          {/* THEME segmented capsule toggle with smooth sliding indicator */}
          <div className="nf-overlay__section">
            <div className="nf-overlay__section-title">THEME</div>
            <div
              className="nf-theme-switcher"
              data-active={activeTheme}
              role="radiogroup"
              aria-label="Theme selection"
            >
              {/* Sliding white pill indicator */}
              <span className="nf-theme-slider" aria-hidden="true" />
              {(["Dark", "Light", "Auto"] as const).map((theme) => (
                <button
                  key={theme}
                  type="button"
                  role="radio"
                  aria-checked={activeTheme === theme}
                  className={`nf-theme-tab${activeTheme === theme ? " is-active" : ""}`}
                  onClick={() => handleThemeChange(theme)}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>

          {/* ACCENT color swatches */}
          <div className="nf-overlay__section">
            <div className="nf-overlay__section-title">ACCENT</div>
            <div
              className="nf-accent-row"
              role="radiogroup"
              aria-label="Accent color selection"
            >
              {ACCENT_COLORS.map(({ label, hex }) => (
                <button
                  key={label}
                  type="button"
                  role="radio"
                  aria-checked={activeAccent === hex}
                  aria-label={`${label} accent`}
                  className={`nf-accent-swatch${activeAccent === hex ? " is-active" : ""}`}
                  style={{ backgroundColor: hex }}
                  onClick={() => handleAccentChange(hex)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Background ambient blobs removed to eliminate side glitches */}
    </>
  );
};

export default Navbar;
