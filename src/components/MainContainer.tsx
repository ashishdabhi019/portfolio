import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import About from "./About";
import Career from "./Career";
import Marquee from "./Marquee";
import Footer from "./Footer";
import ContactForm from "./ContactForm";
import FAQ from "./FAQ";
import Process from "./Process";
import { GreoButton } from "./GreoPage";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import WorkStats from "./WorkStats";
import TechStack from "./TechStack";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoading } from "../context/LoadingProvider";
import { setAllTimeline } from "./utils/GsapScroll";
import { getOptimalSectionOffset, scrollToSection } from "../utils/sectionNavigation";

gsap.registerPlugin(ScrollTrigger);

const MainContainer = () => {
  const { isLoading } = useLoading();
  const location = useLocation();
  const startedWithLoading = useRef(isLoading);

  useEffect(() => {
    // Initialize Lenis for smooth scroll
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.8,
    });

    (
      window as unknown as {
        __lenisInstance?: Lenis | null;
        lenis?: Lenis | null;
      }
    ).__lenisInstance = lenis;
    (
      window as unknown as {
        __lenisInstance?: Lenis | null;
        lenis?: Lenis | null;
      }
    ).lenis = lenis;

    // Immediately stop Lenis if loader is still active
    if (isLoading) {
      lenis.stop();
      lenis.scrollTo(0, { immediate: true });
    }

    lenis.on("scroll", ScrollTrigger.update);

    const rafCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      (
        window as unknown as {
          __lenisInstance?: Lenis | null;
          lenis?: Lenis | null;
        }
      ).__lenisInstance = null;
      (
        window as unknown as {
          __lenisInstance?: Lenis | null;
          lenis?: Lenis | null;
        }
      ).lenis = null;
      lenis.destroy();
      gsap.ticker.remove(rafCb);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Register Career section scroll timeline once main view is active
  useEffect(() => {
    if (isLoading) return;
    const ctx = gsap.context(() => {
      setAllTimeline();
    });
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [isLoading]);

  // Synchronize Lenis start/stop with loading state & cross-route scroll targets
  useEffect(() => {
    const lenis =
      (window as unknown as { __lenisInstance?: Lenis; lenis?: Lenis })
        .__lenisInstance ||
      (window as unknown as { __lenisInstance?: Lenis; lenis?: Lenis }).lenis;
    if (!lenis) return;
    const navState = location.state as {
      scrollTo?: string;
    } | null;
    const scrollTarget =
      navState?.scrollTo ||
      (typeof window !== "undefined" ? window.location.hash : "");

    if (isLoading) {
      lenis.stop();
      lenis.scrollTo(0, { immediate: true });
      return;
    }

    let scrollTimer: number | undefined;
    let settleTimer: number | undefined;
    let userScrolled = false;
    const markUserScrolled = () => {
      userScrolled = true;
    };

    if (!startedWithLoading.current) {
      startedWithLoading.current = true;
      void import("./utils/initialFX").then((mod) => {
        mod.initialFX?.({ preserveScroll: Boolean(scrollTarget) });
      });
    }

    lenis.start();
    if (scrollTarget) {
      window.addEventListener("wheel", markUserScrolled, { passive: true, once: true });
      window.addEventListener("touchstart", markUserScrolled, { passive: true, once: true });

      scrollTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        const el = document.querySelector<HTMLElement>(scrollTarget);
        const initialTargetY = el
          ? Math.max(
              0,
              window.scrollY +
                el.getBoundingClientRect().top +
                getOptimalSectionOffset(el),
            )
          : null;

        scrollToSection(scrollTarget, { duration: 1.0 });

        // Re-align only if dynamic Work horizontal width shifted downstream section bounds
        settleTimer = window.setTimeout(() => {
          if (userScrolled || initialTargetY === null) return;
          const settledEl = document.querySelector<HTMLElement>(scrollTarget);
          if (!settledEl) return;
          const settledTargetY = Math.max(
            0,
            window.scrollY +
              settledEl.getBoundingClientRect().top +
              getOptimalSectionOffset(settledEl),
          );
          if (Math.abs(settledTargetY - initialTargetY) > 20) {
            scrollToSection(scrollTarget, { duration: 0.45 });
          }
        }, 520);
      }, 120);
    } else {
      lenis.scrollTo(0, { immediate: true });
    }

    return () => {
      window.removeEventListener("wheel", markUserScrolled);
      window.removeEventListener("touchstart", markUserScrolled);
      if (scrollTimer !== undefined) {
        window.clearTimeout(scrollTimer);
      }
      if (settleTimer !== undefined) {
        window.clearTimeout(settleTimer);
      }
    };
  }, [isLoading, location.state]);

  return (
    <div className="container-main">
      <Navbar />
      <GreoButton />
      <SocialIcons />
      <div className="container-main">
        <Landing />
        <About />
        <Marquee />
        <WhatIDo />
        <Career />
        <Work />
        <WorkStats />
        <section
          id="techstack"
          aria-label="Engineering Toolkit and Tech Stack"
          style={{
            position: "relative",
            margin: 0,
            padding: 0,
          }}
        >
          <TechStack />
        </section>
        <Process />
        <FAQ />
        <ContactForm />
        <Footer />
      </div>
    </div>
  );
};

export default MainContainer;
