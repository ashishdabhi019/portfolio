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
import Loader from "../components/Loader";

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

  const setLoadingIntercepted = useCallback((value: number | ((prev: number) => number)) => {
    setLoading((prev) => {
      const nextValue = typeof value === "function" ? value(prev) : value;
      // Never allow the progress to go backwards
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

    // Advance initial loader counter smoothly up to 100%
    let pct = 0;
    const progressInterval = setInterval(() => {
      pct = Math.min(pct + Math.round(Math.random() * 6 + 4), 100);
      setLoading(pct);
      if (pct >= 100) {
        clearInterval(progressInterval);
      }
    }, 18);

    // Safety cap: guarantee loader finishes
    const forceComplete = setTimeout(() => {
      setLoading(100);
    }, 2500);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(forceComplete);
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
      {isLoading && <Loader percent={loading} />}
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
