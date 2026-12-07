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
    if (!startedWithLoading.current) {
      startedWithLoading.current = true;
      void import("./utils/initialFX").then((mod) => {
        mod.initialFX?.({ preserveScroll: Boolean(scrollTarget) });
      });
    }

    lenis.start();
    if (scrollTarget) {
      scrollTimer = window.setTimeout(() => {
        const el = document.querySelector(scrollTarget);
        if (el) {
          lenis.scrollTo(el as HTMLElement, {
            duration: 1.1,
            offset: scrollTarget === "#contact-form" ? 0 : -80,
          });
        }
      }, 180);
    } else {
      lenis.scrollTo(0, { immediate: true });
    }

    return () => {
      if (scrollTimer !== undefined) {
        window.clearTimeout(scrollTimer);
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
