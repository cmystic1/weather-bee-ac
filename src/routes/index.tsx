/* ─────────────────────────────────────────────────────────────────────────
 * HOMEPAGE — HVAC Template
 *
 * Placeholders to search-and-replace:
 *   Company name .... "Comfort Pro HVAC"
 *   Phone ........... "+1 (555) 123-4567"  /  tel:+15551234567
 *   Address ......... "City, State, USA"
 *   Service area .... "United States"
 *   Maps query ...... "City+State+USA"
 *
 * Image slots: search for <ImagePlaceholder to find every swap point.
 * ───────────────────────────────────────────────────────────────────────── */

import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { SectionLabel } from "@/components/SectionLabel";
// import blogPosts from "@/data/blogPosts";

// ── Placeholders ──
const COMPANY_NAME = "Weather Bee AC and Heating LLC";
const ADDRESS = "City, State, USA";
const MAPS_QUERY = "Weather+Bee+AC+and+Heating+LLC";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Weather Bee AC and Heating LLC — Heating & Air Conditioning Service" },
      {
        name: "description",
        content:
          "Expert HVAC solutions for your business or home. Reliable ductwork, heating, and cooling services.",
      },
      { property: "og:title", content: "Weather Bee AC and Heating LLC" },
      {
        property: "og:description",
        content: "Reliable ductwork, heating, and cooling services.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const heroSlidesRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const svcTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from(".hero-line", {
        yPercent: 110,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.2,
      });
      // Mission stagger reveal
      const words = missionRef.current?.querySelectorAll(".mission-word");
      if (words) {
        gsap.from(words, {
          opacity: 0.1,
          duration: 0.8,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: missionRef.current,
            start: "top 80%",
            end: "bottom 60%",
            scrub: 1,
          },
        });
      }

    });

    // Recalculate trigger positions after layout settles (fonts/images loading)
    const refresh = () => ScrollTrigger.refresh();
    requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);

    // Hero slideshow — slow zoom in per slide, crossfade without zoom-out
    const slides = heroSlidesRef.current?.querySelectorAll<HTMLElement>(".hero-slide");
    let heroInterval: ReturnType<typeof setInterval> | null = null;
    if (slides && slides.length > 0) {
      const VISIBLE = 6;
      const FADE = 1.8;
      const ZOOM_MAX = 1.18;

      slides.forEach((s, i) => {
        gsap.set(s, { opacity: i === 0 ? 1 : 0, scale: 1, zIndex: i === 0 ? 2 : 1 });
      });
      gsap.to(slides[0], {
        scale: ZOOM_MAX,
        duration: VISIBLE + FADE,
        ease: "none",
      });

      let current = 0;
      const cycle = () => {
        const next = (current + 1) % slides.length;
        const outgoing = current;

        gsap.set(slides[next], { opacity: 0, scale: 1, zIndex: 2 });
        gsap.to(slides[next], { opacity: 1, duration: FADE, ease: "power2.out" });
        gsap.to(slides[next], {
          scale: ZOOM_MAX,
          duration: VISIBLE + FADE,
          ease: "none",
        });

        gsap.to(slides[outgoing], {
          opacity: 0,
          duration: FADE,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(slides[outgoing], { zIndex: 1, scale: 1 });
          },
        });

        current = next;
      };

      heroInterval = setInterval(cycle, VISIBLE * 1000);
    }

    // Services — scroll-driven card crossfade
    const section = servicesRef.current;
    const svcCards = svcTrackRef.current?.querySelectorAll<HTMLElement>(".service-card");
    let svcRaf = 0;
    if (section && svcCards && svcCards.length === 3) {
      svcCards[1].style.opacity = "0";
      svcCards[2].style.opacity = "0";

      const smooth = (t: number) => t * t * (3 - 2 * t);

      let lastProgress = -1;
      const tickSvc = () => {
        const rect = section.getBoundingClientRect();
        const total = section.offsetHeight - window.innerHeight;
        if (total > 0) {
          const scrolled = Math.max(0, -rect.top);
          const progress = Math.min(1, Math.max(0, scrolled / total));
          if (progress !== lastProgress) {
            const p1 = Math.min(1, progress * 2);
            const p2 = Math.min(1, Math.max(0, (progress - 0.5) * 2));
            svcCards[1].style.opacity = `${smooth(p1)}`;
            svcCards[2].style.opacity = `${smooth(p2)}`;
            lastProgress = progress;
          }
        }
        svcRaf = requestAnimationFrame(tickSvc);
      };
      svcRaf = requestAnimationFrame(tickSvc);
    }

    return () => {
      ctx.revert();
      window.removeEventListener("load", refresh);
      if (svcRaf) cancelAnimationFrame(svcRaf);
      if (heroInterval) clearInterval(heroInterval);
    };
  }, []);

  const missionText =
    "We strive to provide top-notch HVAC solutions to our clients. Our mission is to ensure comfort and efficiency in every home and business we service.";

  return (
    <div>
      {/* HERO — Atmosphere */}
      <section
        ref={heroRef}
        data-hero-dark
        className="relative -mt-16 min-h-screen flex flex-col overflow-hidden isolate"
      >
        <div ref={heroSlidesRef} className="absolute inset-0 z-0 bg-steel">
          {[
            { area: "HERO SLIDE 1", hint: "Outdoor AC condenser unit being serviced — wide cinematic, warm light" },
            { area: "HERO SLIDE 2", hint: "HVAC technician working on rooftop unit — atmospheric, golden hour" },
            { area: "HERO SLIDE 3", hint: "Modern indoor air handler installation — clean, professional" },
          ].map((img, i) => (
            <div
              key={img.area}
              className="hero-slide absolute inset-0 will-change-transform"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <img src="/heroSlide/heroslide1.jpg" alt="2 AC units outside"
                className="absolute inset-0 w-full h-full object-cover" />            </div>
          ))}
        </div>
        <div className="absolute inset-0 z-[1] bg-steel/35 pointer-events-none" />

        <div className="relative z-10 container-edge flex-1 flex flex-col justify-end items-start pt-24 pb-14 md:pb-20">
          <div className="overflow-hidden">
            <h1 className="font-sans font-light uppercase text-hero-lite tracking-tight text-onyx">
              <span className="block overflow-hidden">
                <span className="hero-line block">EXPERT HVAC</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block text-velocity">SOLUTIONS.</span>
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Core Mission */}
      <section className="hairline-top py-32 md:py-48 bg-silver/25">
        <div className="container-edge">
          <SectionLabel align="center" className="mb-16 md:mb-24">
            Mission
          </SectionLabel>
          <div ref={missionRef} className="max-w-4xl mx-auto text-center">
            <h2 className="font-sans font-light leading-[1.25] tracking-tight text-[clamp(1.5rem,3.6vw,2.75rem)] text-steel">
              {missionText.split(" ").map((w, i) => (
                <span key={i} className="mission-word inline-block mr-[0.25em]">
                  {w}
                </span>
              ))}
            </h2>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Services (sticky stack, scroll-driven) */}
      <section
        ref={servicesRef}
        className="hairline-top relative bg-onyx h-[300vh]"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
          <div className="relative z-30 container-edge pt-20 md:pt-24 pb-4 md:pb-6 flex items-center justify-between gap-4">
            <SectionLabel>Services</SectionLabel>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-steel/70 hover:text-steel border-b border-steel/20 hover:border-steel pb-1 transition-colors"
            >
              View all services →
            </Link>
          </div>

          <div ref={svcTrackRef} className="relative flex-1 overflow-hidden">
            {[
              {
                n: "01",
                title: "AC Repair",
                blurb: "Keep your cooling system running efficiently all summer long.",
                accent: "velocity" as const,
                imgArea: "SERVICE · AC REPAIR",
                imgHint: "Technician repairing an air conditioning unit — professional",
              },
              {
                n: "02",
                title: "Heater Repair",
                blurb: "Stay warm during Arizona's cooler months with reliable heating.",
                accent: "velocity" as const,
                imgArea: "SERVICE · HEATER REPAIR",
                imgHint: "Furnace repair in progress — warm tones, professional",
              },
              {
                n: "03",
                title: "Thermostat",
                blurb: "Smart thermostat installation and repair for optimal comfort.",
                accent: "velocity" as const,
                imgArea: "SERVICE · THERMOSTAT",
                imgHint: "Smart thermostat being installed on a wall — clean, modern",
              },
            ].map((s, i) => (
              <article
                key={s.n}
                className="service-card absolute inset-0 flex flex-col will-change-transform bg-onyx"
                style={{ zIndex: i + 1 }}
              >
                <div className="flex-1 mx-6 md:mx-12 mt-2 md:mt-4 relative overflow-hidden bg-silver">
                  <img src="heroSlide/heroslide3.jpg" alt="More AC units outside"
                    className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="container-edge py-6 md:py-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs tracking-widest text-steel/60">{s.n}</span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${s.accent === "frost" ? "bg-frost" : "bg-velocity"}`}
                    />
                  </div>
                  <h4 className="font-sans font-light leading-[0.95] tracking-tight text-[clamp(2rem,5vw,4rem)] text-steel mb-3">
                    {s.title}
                  </h4>
                  <p className="text-steel/80 leading-relaxed max-w-xl text-sm md:text-base min-h-[3.25em]">
                    {s.blurb}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — HVAC in Action */}
      <section className="hairline-top py-24 md:py-32">
        <div className="container-edge grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="reveal-item">
            <SectionLabel className="mb-8">HVAC in Action</SectionLabel>
            <h3 className="font-sans font-light leading-[1.15] tracking-tight text-[clamp(1.75rem,4vw,3rem)] text-steel">
              Comfort and efficiency in every home and business we service.
            </h3>
          </div>
          <div className="aspect-[4/3] w-full relative overflow-hidden bg-silver reveal-item">
            <img src="/heroSlide/heroslide2.jpg" alt="HVAC technician installing AC unit"
              className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* SECTION 5 — Blog preview (commented out for now)
      <section className="hairline-top py-20 md:py-28 bg-silver/25">
        <div className="container-edge">
          <div className="flex items-end justify-between gap-6 mb-10 md:mb-14">
            <div className="reveal-item">
              <SectionLabel className="mb-5">HVAC Tips &amp; Guides</SectionLabel>
              <h3 className="font-sans font-light leading-[1.05] tracking-tight text-[clamp(1.75rem,4vw,3rem)] text-steel">
                From the <span className="text-velocity">Blog.</span>
              </h3>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* SECTION 6 — Contact CTA */}
      <section className="hairline-top py-12 md:py-16">
        <div className="container-edge">
          <div className="relative rounded-3xl bg-silver/30 overflow-hidden reveal-item">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center px-8 py-10 md:px-10 md:py-12 lg:px-14 lg:py-14">
              <div>
                <SectionLabel className="mb-5">Contact Us</SectionLabel>
                <h3 className="font-sans font-light leading-[1.05] tracking-tight text-[clamp(2rem,4.5vw,3.75rem)] text-steel mb-5">
                  Get a free <span className="text-velocity">quote</span> today.
                </h3>
                <p className="text-steel/70 leading-relaxed max-w-md text-sm md:text-base">
                  We stay in constant communication with our customers until the job is done. Drop us a line — for a
                  free quote, questions, or special requests.
                </p>
              </div>

              <div className="flex flex-col gap-5 md:items-end">
                <div className="flex flex-wrap items-center gap-3 md:justify-end">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-velocity text-onyx px-6 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-steel transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
                    Get a Free Quote
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-steel/70 hover:text-steel border-b border-steel/20 hover:border-steel pb-1 transition-colors"
                  >
                    Get directions →
                  </a>
                </div>
                <div className="hairline-top pt-5 w-full md:text-right">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50 mb-1">
                    Based in
                  </p>
                  <p className="text-sm text-steel/80">{ADDRESS}</p>
                </div>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="absolute -bottom-10 -right-4 md:-bottom-16 md:-right-6 font-sans font-light leading-none text-[10rem] md:text-[18rem] text-steel/[0.05] select-none pointer-events-none"
            >
              /
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
