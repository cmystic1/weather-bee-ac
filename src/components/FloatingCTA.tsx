import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { killLenis } from "@/lib/smoothScroll";

/**
 * Floating magnetic "Request Quote" CTA — fixed to the bottom-right of the
 * viewport, follows the cursor within a 280px radius. Hidden on the contact
 * page (where it would be redundant) and on mobile (the mobile header has its
 * own CTA). Rendered at the root layout level so it's above page content on
 * every route without being constrained by any section's stacking context.
 */
export function FloatingCTA() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = btnRef.current;
    if (!el) return;

    const xSet = gsap.quickSetter(el, "x", "px");
    const ySet = gsap.quickSetter(el, "y", "px");
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy);
      const max = 280;
      if (dist < max) {
        const k = (1 - dist / max) * 0.35;
        tx = dx * k;
        ty = dy * k;
      } else {
        tx = 0;
        ty = 0;
      }
    };

    let raf = 0;
    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      xSet(cx);
      ySet(cy);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  if (pathname === "/contact") return null;

  return (
    <Link
      ref={btnRef}
      to="/contact"
      onClick={() => {
        if (pathname !== "/contact") killLenis();
      }}
      className="magnetic-btn fixed bottom-6 right-6 z-[70] hidden md:inline-flex items-center gap-2 rounded-full bg-velocity text-onyx px-5 py-3 font-mono text-xs font-medium uppercase tracking-widest shadow-[0_10px_40px_-10px_var(--color-velocity)] hover:bg-steel transition-colors pointer-events-auto"
      aria-label="Get a free estimate"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-onyx animate-pulse" />
      Get a Free Estimate
    </Link>
  );
}
