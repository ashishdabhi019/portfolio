import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import Loading from "../components/LoadingCharacter";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number | ((prev: number) => number)) => void;
}

export const LoadingContext = createContext<LoadingType | null>(null);

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const location = useLocation();
  const [skipInitialLoader] = useState(() => {
    if (typeof window === "undefined") return false;
    const navState = location.state as {
      skipLoader?: boolean;
      scrollTo?: string;
    } | null;
    let returningFromWork = false;
    try {
      returningFromWork =
        sessionStorage.getItem("ad_return_from_work") === "1";
    } catch {
      returningFromWork = false;
    }
    return Boolean(
      navState?.skipLoader ||
        navState?.scrollTo ||
        window.location.hash ||
        returningFromWork,
    );
  });
  const skipLoaderRef = useRef(skipInitialLoader);
  const [isLoading, setIsLoading] = useState(!skipInitialLoader);
  const [loading, setLoading] = useState(skipInitialLoader ? 100 : 0);
  const hasRealProgress = useRef(false);

  const setLoadingIntercepted = useCallback((value: number | ((prev: number) => number)) => {
    setLoading((prev) => {
      const nextValue = typeof value === "function" ? value(prev) : value;
      if (nextValue > 0) hasRealProgress.current = true;
      // Never allow the progress to go backwards (e.g. from 100 back to 51)
      return Math.max(prev, nextValue);
    });
  }, []);

  useEffect(() => {
    // Ensure document theme is synchronized on loader mount
    try {
      const raw = localStorage.getItem("portfolio_theme") || "auto";
      const saved = raw.toLowerCase();
      const isLight =
        saved === "light" ||
        (saved === "auto" &&
          !!window.matchMedia?.("(prefers-color-scheme: light)").matches);
      const theme = isLight ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", theme);
      document.documentElement.setAttribute("data-theme-setting", saved);
      document.documentElement.style.colorScheme = theme;
    } catch (err) {
      void err;
    }

    try {
      sessionStorage.removeItem("ad_return_from_work");
    } catch (err) {
      void err;
    }

    if (skipLoaderRef.current) {
      return;
    }

    let fallbackInterval: ReturnType<typeof setInterval> | null = null;
    let pct = 0;

    // After 1.5s, if 3D scene hasn't loaded (mobile / slow connection),
    // auto-advance the progress bar so the user isn't stuck at 0%
    const kickstarter = setTimeout(() => {
      if (!hasRealProgress.current) {
        fallbackInterval = setInterval(() => {
          pct = Math.min(pct + Math.round(Math.random() * 5 + 2), 90);
          setLoading(pct);
          if (pct >= 90 && fallbackInterval) {
            clearInterval(fallbackInterval);
            fallbackInterval = null;
          }
        }, 80);
      }
    }, 1500);

    // Hard cap: force-complete loading after 10 seconds max
    const forceComplete = setTimeout(() => {
      setLoading(100);
    }, 10000);

    return () => {
      clearTimeout(kickstarter);
      clearTimeout(forceComplete);
      if (fallbackInterval) clearInterval(fallbackInterval);
    };
  }, []);

  /* ── Strict Scroll Lock while loader is active ── */
  useEffect(() => {
    if (isLoading) {
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";

      const preventTouch = (e: TouchEvent) => {
        if (e.cancelable) e.preventDefault();
      };
      const preventWheel = (e: WheelEvent) => {
        if (e.cancelable) e.preventDefault();
      };
      const preventKeys = (e: KeyboardEvent) => {
        if (
          [
            "Space",
            "ArrowUp",
            "ArrowDown",
            "PageUp",
            "PageDown",
            "Home",
            "End",
          ].includes(e.code)
        ) {
          e.preventDefault();
        }
      };

      window.addEventListener("touchmove", preventTouch, { passive: false });
      window.addEventListener("wheel", preventWheel, { passive: false });
      window.addEventListener("keydown", preventKeys, { passive: false });

      return () => {
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
        document.body.style.overflowY = "";
        document.body.style.touchAction = "";
        window.removeEventListener("touchmove", preventTouch);
        window.removeEventListener("wheel", preventWheel);
        window.removeEventListener("keydown", preventKeys);
      };
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.overflowY = "";
      document.body.style.touchAction = "";
    }
  }, [isLoading]);

  const value = {
    isLoading,
    setIsLoading,
    setLoading: setLoadingIntercepted,
  };

  return (
    <LoadingContext.Provider value={value as LoadingType}>
      {isLoading && <Loading percent={loading} />}
      <main className={isLoading ? "main-body" : "main-body main-active"}>
        {children}
      </main>
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};
