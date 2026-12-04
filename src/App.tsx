import { lazy, Suspense, useLayoutEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import "./App.css";

// Remove legacy /greo path immediately on load and replace with root
if (
  typeof window !== "undefined" &&
  (window.location.pathname === "/greo" ||
    window.location.pathname.startsWith("/greo/"))
) {
  window.history.replaceState(null, "", "/");
}

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const WorkPage = lazy(() => import("./components/WorkPage"));
import { LoadingProvider } from "./context/LoadingProvider";

// Synchronously force y=0 before first paint when entering /work so CSS scroll-behavior never animates bottom-to-top
const WorkRouteScrollReset = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (pathname !== "/work" && !pathname.startsWith("/work/")) return;

    const w = window as unknown as {
      __lenisInstance?: {
        scrollTo?: (
          target: number,
          opts?: { immediate?: boolean; force?: boolean },
        ) => void;
        stop?: () => void;
      } | null;
      lenis?: {
        scrollTo?: (
          target: number,
          opts?: { immediate?: boolean; force?: boolean },
        ) => void;
        stop?: () => void;
      } | null;
    };
    w.__lenisInstance?.scrollTo?.(0, { immediate: true, force: true });
    w.lenis?.scrollTo?.(0, { immediate: true, force: true });
    w.__lenisInstance?.stop?.();
    w.lenis?.stop?.();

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
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <WorkRouteScrollReset />
      <Routes>
        {/* Redirect /greo path directly to root */}
        <Route path="/greo/*" element={<Navigate to="/" replace />} />
        <Route path="/greo" element={<Navigate to="/" replace />} />

        {/* Dedicated full portfolio archive */}
        <Route
          path="/work"
          element={
            <Suspense fallback={null}>
              <WorkPage />
            </Suspense>
          }
        />
        <Route path="/work/*" element={<Navigate to="/work" replace />} />

        {/* Main portfolio - Always rendered to preserve state & scroll */}
        <Route
          path="/*"
          element={
            <LoadingProvider>
              <Suspense>
                <MainContainer>
                  <Suspense>
                    <CharacterModel />
                  </Suspense>
                </MainContainer>
              </Suspense>
            </LoadingProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
