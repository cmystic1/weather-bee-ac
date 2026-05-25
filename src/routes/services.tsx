/* ─────────────────────────────────────────────────────────────────────────
 * SERVICES PAGE — HVAC Template
 *
 * Placeholders: Comfort Pro HVAC · +1 (555) 123-4567 · hello@placeholder.com
 * Image slots: search for <ImagePlaceholder to find every swap point.
 * ───────────────────────────────────────────────────────────────────────── */

import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { SectionLabel } from "@/components/SectionLabel";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { getLenis } from "@/lib/smoothScroll";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Comfort Pro HVAC" },
      {
        name: "description",
        content:
          "Ductwork, heating, and cooling services from Comfort Pro HVAC.",
      },
      { property: "og:title", content: "Services — Comfort Pro HVAC" },
      {
        property: "og:description",
        content: "Ductwork, heating, and cooling services.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    n: "01",
    title: "AC Repair",
    body: "Keep your cooling system running efficiently all summer long.",
    tags: ["Repair", "Residential", "Commercial"],
    accent: "velocity" as const,
    imgArea: "SERVICE · AC REPAIR",
    imgHint: "Technician repairing an air conditioning unit — professional",
  },
  {
    n: "02",
    title: "Heater Repair",
    body: "Stay warm during Arizona's cooler months with reliable heating.",
    tags: ["Repair", "Residential"],
    accent: "velocity" as const,
    imgArea: "SERVICE · HEATER REPAIR",
    imgHint: "Furnace repair in progress — warm tones, professional",
  },
  {
    n: "03",
    title: "Thermostat",
    body: "Smart thermostat installation and repair for optimal comfort.",
    tags: ["Install", "Repair"],
    accent: "velocity" as const,
    imgArea: "SERVICE · THERMOSTAT",
    imgHint: "Smart thermostat being installed on a wall — clean, modern",
  },
  {
    n: "04",
    title: "Wiring Repairs",
    body: "Safe, code-compliant electrical work for your HVAC systems.",
    tags: ["Repair", "Safety"],
    accent: "frost" as const,
    imgArea: "SERVICE · WIRING",
    imgHint: "HVAC electrical wiring work — detail shot, professional",
  },
  {
    n: "05",
    title: "Coil Cleaning",
    body: "Improve efficiency and air quality with professional cleaning.",
    tags: ["Maintenance", "Efficiency"],
    accent: "velocity" as const,
    imgArea: "SERVICE · COIL CLEANING",
    imgHint: "Technician cleaning AC coils — close-up, professional",
  },
  {
    n: "06",
    title: "Preventive Maintenance",
    body: "Regular tune-ups to prevent costly breakdowns.",
    tags: ["Maintenance", "Residential", "Commercial"],
    accent: "frost" as const,
    imgArea: "SERVICE · MAINTENANCE",
    imgHint: "HVAC technician performing maintenance inspection — professional",
  },
  {
    n: "07",
    title: "Rooftop Unit Service",
    body: "Expert commercial and residential rooftop HVAC service.",
    tags: ["Commercial", "Residential"],
    accent: "velocity" as const,
    imgArea: "SERVICE · ROOFTOP",
    imgHint: "Rooftop HVAC unit being serviced — wide angle, professional",
  },
  {
    n: "08",
    title: "Installation",
    body: "Professional HVAC system installation for new builds and replacements.",
    tags: ["Install", "Residential", "Commercial"],
    accent: "velocity" as const,
    imgArea: "SERVICE · INSTALLATION",
    imgHint: "New HVAC system installation in progress — wide shot",
  },
];

function ServicesPage() {
  const hash = useRouterState({ select: (s) => s.location.hash });

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(y, { duration: 1.2 });
      } else {
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 200);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <div>
      {/* Banner — minimal */}
      <section className="container-edge pt-20 md:pt-28 pb-14 md:pb-20 hairline-bottom">
        <div className="reveal-item">
          <SectionLabel className="mb-6">Services</SectionLabel>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h1 className="font-sans font-light leading-[1] tracking-tight text-[clamp(2rem,4.5vw,4rem)] text-steel">
              Our <span className="text-velocity">Services.</span>
            </h1>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50">
              08 Services
            </p>
          </div>
        </div>
      </section>

      {/* Services grid — 3-up cards */}
      <section id="services-grid" className="container-edge py-20 md:py-28 scroll-mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 lg:gap-10">
          {services.map((s) => (
            <article key={s.n} className="group flex flex-col reveal-item">
              <div className="relative aspect-[4/3] mb-6 md:mb-8 overflow-hidden bg-silver">
                <ImagePlaceholder fill area={s.imgArea} hint={s.imgHint} dimensions="4:3" variant="light" />
              </div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs tracking-widest text-steel/50">{s.n}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${s.accent === "frost" ? "bg-frost" : "bg-velocity"}`}
                />
              </div>
              <h2 className="font-sans font-light text-2xl md:text-3xl tracking-tight mb-4 text-steel group-hover:text-velocity transition-colors">
                {s.title}
              </h2>
              <p className="text-steel/70 text-sm leading-relaxed mb-6">{s.body}</p>
              <div className="mt-auto pt-4 hairline-top flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-steel/60 border border-steel/20 rounded-full px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process strip */}
      <section className="hairline-top">
        <div className="container-edge py-16 md:py-20">
          <SectionLabel className="mb-10 reveal-item">Process</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {[
              { n: "01", label: "Request", body: "Share details of what you're looking for." },
              { n: "02", label: "Quote", body: "We'll contact you with a tailored quote." },
              { n: "03", label: "Service", body: "Reliable installation, service, or restoration." },
              { n: "04", label: "Support", body: "Constant communication until the job is done." },
            ].map((p) => (
              <div key={p.n} className="flex flex-col reveal-item">
                <span className="font-mono text-xs tracking-widest text-steel/40 mb-3">{p.n}</span>
                <h4 className="font-sans font-light text-xl tracking-tight text-steel mb-2">
                  {p.label}
                </h4>
                <p className="text-sm text-steel/70 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-edge py-10 md:py-14">
        <div className="rounded-3xl bg-silver/30 p-8 md:p-10 lg:p-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 reveal-item">
          <div className="flex-1 min-w-0">
            <SectionLabel className="mb-4">Next step</SectionLabel>
            <h3 className="font-sans font-light leading-[1.1] tracking-tight text-[clamp(1.5rem,3vw,2.25rem)] text-steel">
              Ready to ensure comfort <span className="text-velocity">and efficiency?</span>
            </h3>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-velocity text-onyx px-6 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-steel transition-colors shrink-0 self-start md:self-auto"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
            Get a Free Quote
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
