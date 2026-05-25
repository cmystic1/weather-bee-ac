import { useEffect } from "react";

/**
 * Global scroll-reveal. Any element with `.reveal-item` fades up from 36px
 * below when it enters the viewport, once. Auto-picks up items added by
 * client-side navigation via MutationObserver.
 */
export function useReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .querySelectorAll<HTMLElement>(".reveal-item")
        .forEach((el) => el.classList.add("revealed"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    const observe = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(".reveal-item:not(.revealed)").forEach((el) =>
        io.observe(el),
      );
    };

    observe(document.body);

    const mo = new MutationObserver((muts) => {
      muts.forEach((m) => {
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 1) observe(n as Element);
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
