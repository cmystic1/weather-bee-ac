import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Module-level instance so modals/overlays and nav handlers can coordinate
// with Lenis without prop-drilling or context.
let lenisInstance: Lenis | null = null;
let tickerFn: ((time: number) => void) | null = null;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function lockScroll() {
  lenisInstance?.stop();
  if (typeof document !== "undefined") {
    document.body.dataset.scrollLocked = "true";
    document.body.style.overflow = "hidden";
  }
}

export function unlockScroll() {
  lenisInstance?.start();
  if (typeof document !== "undefined") {
    delete document.body.dataset.scrollLocked;
    document.body.style.overflow = "";
  }
}

/**
 * Destroys the current Lenis instance and snaps scroll to 0 immediately.
 * Call before navigating to a different route so the new page loads at the top
 * — bypasses any in-flight Lenis smooth-scroll that would otherwise persist.
 */
export function killLenis() {
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  lenisInstance?.destroy();
  lenisInstance = null;
  if (typeof window !== "undefined") {
    window.scrollTo(0, 0);
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }
}

/**
 * Smooth-scrolls to the top using the current Lenis instance if available,
 * otherwise falls back to native `scrollTo({ behavior: "smooth" })`.
 * Use for same-page clicks on nav links (clicking the current route's link).
 */
export function smoothScrollTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.2 });
  } else if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function createLenis() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  lenisInstance = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  tickerFn = tick;
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.refresh();
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    // On route change (including initial mount): tear down any previous Lenis
    // and rebuild fresh after a tick so the new page has rendered at top:0
    // before Lenis attaches its scroll handling.
    killLenis();
    const t = setTimeout(() => {
      if (typeof window !== "undefined") createLenis();
    }, 100);
    return () => {
      clearTimeout(t);
      killLenis();
    };
  }, [pathname]);

  return <>{children}</>;
}
