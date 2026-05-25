/* ─────────────────────────────────────────────────────────────────────────
 * PROJECTS PAGE — HVAC Template
 *
 * Placeholders: Comfort Pro HVAC
 * Image slots: search for <ImagePlaceholder to find every swap point.
 * ───────────────────────────────────────────────────────────────────────── */

import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SectionLabel } from "@/components/SectionLabel";

import { lockScroll, unlockScroll } from "@/lib/smoothScroll";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Comfort Pro HVAC" },
      {
        name: "description",
        content: "Explore our projects: HVAC installations and service work.",
      },
      { property: "og:title", content: "Projects — Comfort Pro HVAC" },
      { property: "og:description", content: "Explore our projects: HVAC in action." },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  { before: "/projects/before1.avif", after: "/projects/after1.avif", label: "Project 01" },
  { before: "/projects/before2.avif", after: "/projects/after2.avif", label: "Project 02" },
  { before: "/projects/before3.avif", after: "/projects/after3.avif", label: "Project 03" },
];

const allImages = projects.flatMap((p) => [
  { src: p.before, alt: `${p.label} before` },
  { src: p.after, alt: `${p.label} after` },
]);

function ProjectsPage() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div>
      <section className="container-edge pt-20 md:pt-28 pb-14 md:pb-20 hairline-bottom">
        <div className="reveal-item">
          <SectionLabel className="mb-6">Projects</SectionLabel>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h1 className="font-sans font-light leading-[1] tracking-tight text-[clamp(2rem,4.5vw,4rem)] text-steel">
              HVAC in <span className="text-velocity">Action.</span>
            </h1>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50">
              03 Projects
            </p>
          </div>
        </div>
      </section>

      {/* Before / After grid */}
      <section className="container-edge py-14 md:py-20 flex flex-col gap-12">
        {projects.map((proj, i) => (
          <div key={i} className="reveal-item">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50 mb-3">
              {proj.label}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setActive(i * 2)}
                className="relative overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-velocity bg-silver"
                aria-label={`${proj.label} — Before`}
              >
                <img src={proj.before} alt={`${proj.label} before`} className="w-full h-full object-cover" />
                <span className="absolute bottom-2 left-2 font-mono text-[10px] uppercase tracking-[0.18em] bg-velocity/70 text-onyx px-2 py-1 rounded">Before</span>
              </button>
              <button
                type="button"
                onClick={() => setActive(i * 2 + 1)}
                className="relative overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-velocity bg-silver"
                aria-label={`${proj.label} — After`}
              >
                <img src={proj.after} alt={`${proj.label} after`} className="w-full h-full object-cover" />
                <span className="absolute bottom-2 left-2 font-mono text-[10px] uppercase tracking-[0.18em] bg-velocity/70 text-onyx px-2 py-1 rounded">After</span>
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="container-edge py-10 md:py-14">
        <div className="rounded-3xl bg-silver/30 p-8 md:p-10 lg:p-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 reveal-item">
          <div className="flex-1 min-w-0">
            <SectionLabel className="mb-4">Coming soon</SectionLabel>
            <h3 className="font-sans font-light leading-[1.1] tracking-tight text-[clamp(1.5rem,3vw,2.25rem)] text-steel">
              All products — new projects are <span className="text-velocity">coming soon.</span>
            </h3>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-velocity text-onyx px-6 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-steel transition-colors shrink-0 self-start md:self-auto"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
            Contact Us
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>

      <Lightbox
        open={active !== null}
        index={active}
        total={allImages.length}
        onClose={() => setActive(null)}
        onPrev={() =>
          setActive((i) => (i === null ? i : (i - 1 + allImages.length) % allImages.length))
        }
        onNext={() =>
          setActive((i) => (i === null ? i : (i + 1) % allImages.length))
        }
      />
    </div>
  );
}

function Lightbox({
  open,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  open: boolean;
  index: number | null;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);

  const CLOSE_MS = 520;

  useEffect(() => {
    if (open) {
      setMounted(true);
      const id = requestAnimationFrame(() =>
        requestAnimationFrame(() => setShown(true)),
      );
      return () => cancelAnimationFrame(id);
    } else if (mounted) {
      setShown(false);
      const id = setTimeout(() => setMounted(false), CLOSE_MS);
      return () => clearTimeout(id);
    }
  }, [open, mounted]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    lockScroll();
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open, onClose, onPrev, onNext]);

  if (!mounted || index === null) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${shown ? "opacity-100" : "opacity-0"
        }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Project ${String(index + 1).padStart(2, "0")}`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute inset-0 bg-steel/80 backdrop-blur-sm"
      />

      <div
        className={`relative w-[min(92vw,1100px)] aspect-[16/10] transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${shown
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-[0.88] translate-y-4"
          }`}
      >
        <img
          src={allImages[index].src}
          alt={allImages[index].alt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-3 -right-3 md:-top-5 md:-right-5 h-11 w-11 rounded-full bg-onyx border border-steel/30 hover:bg-velocity hover:border-velocity hover:text-onyx flex items-center justify-center font-mono text-sm transition-colors"
          aria-label="Close"
        >
          ×
        </button>
      </div>

      {/* Prev / Next controls */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous project"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 h-12 w-12 md:h-14 md:w-14 rounded-full bg-onyx border border-steel/30 hover:bg-velocity hover:border-velocity hover:text-onyx flex items-center justify-center font-mono text-lg transition-colors"
      >
        ←
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next project"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 h-12 w-12 md:h-14 md:w-14 rounded-full bg-onyx border border-steel/30 hover:bg-velocity hover:border-velocity hover:text-onyx flex items-center justify-center font-mono text-lg transition-colors"
      >
        →
      </button>

      {/* Counter */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.24em] text-steel/70">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </div>
  );
}
