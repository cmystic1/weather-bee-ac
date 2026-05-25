import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { getLenis, killLenis, smoothScrollTop } from "@/lib/smoothScroll";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input:not([disabled]), select:not([disabled])';

const nav = [
  { to: "/", label: "Index" },
  { to: "/services", label: "Services", children: ["AC Repair", "Heater Repair", "Thermostat", "Installation"] },
  { to: "/projects", label: "Projects" },
  // { to: "/blog", label: "Blog" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const linkBase =
  "rounded-full px-4 py-2 font-mono text-xs font-medium tracking-widest text-steel hover:text-velocity hover:bg-steel/10 transition-colors";
const linkActive = "rounded-full px-4 py-2 font-mono text-xs font-medium tracking-widest bg-velocity !text-black";

// ── Placeholders — search-and-replace with the client's real details ──
const COMPANY_NAME = "Weather Bee AC and Heating LLC";
const PHONE = "+1 (623) 980-1111";
const PHONE_HREF = "tel:6239801111";
const LOCATION_TAG = "City · State · US";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const [svcMobileOpen, setSvcMobileOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const logoTextRef = useRef<HTMLSpanElement>(null);

  // Nav link click handler:
  // - Same page + no targetId → smooth-scroll to top
  // - Same page + targetId → smooth-scroll to element with that id
  // - Different page → kill Lenis so the new page snaps to scrollTop 0
  //   (if targetId is passed, the URL hash carries it and the target page
  //   scrolls to the element after mounting)
  const navClick =
    (to: string, close?: () => void, targetId?: string) =>
    (e: React.MouseEvent) => {
      close?.();
      if (pathname === to) {
        e.preventDefault();
        if (targetId) {
          const el = document.getElementById(targetId);
          if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 72;
            const lenis = getLenis();
            if (lenis) {
              lenis.scrollTo(y, { duration: 1.2 });
            } else {
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }
        } else {
          smoothScrollTop();
        }
      } else {
        killLenis();
      }
    };

  // Detect when a `[data-hero-dark]` element actually overlaps the logo's own
  // bounding rect (both axes). Full-width hero images trigger the flip; partial
  // images (col-span-7 on the right) don't, since they don't cover the logo.
  useEffect(() => {
    if (typeof window === "undefined") return;
    let raf = 0;
    const tick = () => {
      const logoEl = logoTextRef.current;
      if (!logoEl) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const logoRect = logoEl.getBoundingClientRect();
      const els = document.querySelectorAll<HTMLElement>("[data-hero-dark]");
      let over = false;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const xOverlap = r.left < logoRect.right && r.right > logoRect.left;
        const yOverlap = r.top < logoRect.bottom && r.bottom > logoRect.top;
        if (xOverlap && yOverlap) {
          over = true;
          break;
        }
      }
      setOverDark(over);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Close desktop dropdown on outside click
  const svcRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!svcOpen) return;
    const onDown = (e: MouseEvent) => {
      if (svcRef.current && !svcRef.current.contains(e.target as Node)) {
        setSvcOpen(false);
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [svcOpen]);

  // Lock body scroll while mobile sidebar is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Focus trap + initial focus inside mobile sidebar
  useEffect(() => {
    if (!open) return;
    const panel = sidebarRef.current;
    if (!panel) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const getFocusable = () =>
      Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => !el.hasAttribute("disabled") && el.tabIndex !== -1,
      );
    // Move focus into the panel
    const first = getFocusable()[0];
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const list = getFocusable();
      if (list.length === 0) {
        e.preventDefault();
        return;
      }
      const firstEl = list[0];
      const lastEl = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && active === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && active === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    panel.addEventListener("keydown", onKey);
    return () => {
      panel.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [open]);

  // ESC to close mobile sidebar
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const closeAll = () => {
    setOpen(false);
    setSvcMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="container-edge flex items-center justify-between h-16 relative">
        <Link
          to="/"
          className="flex items-center gap-3 group pointer-events-auto"
          onClick={navClick("/", closeAll)}
        >
          <img
            src="/logo.avif"
            alt={COMPANY_NAME}
            className="h-7 md:h-8 w-auto object-contain transition-opacity group-hover:opacity-80"
          />
          <span
            ref={logoTextRef}
            className={`font-display text-xs md:text-sm font-medium tracking-tight transition-colors duration-300 ${
              overDark ? "text-onyx" : "text-steel"
            }`}
          >
            {COMPANY_NAME}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-steel/25 bg-onyx/75 backdrop-blur-md p-1 pointer-events-auto absolute left-1/2 -translate-x-1/2 shadow-[0_4px_20px_-8px_rgba(45,49,66,0.15)]">
          {nav.map((item) => {
            if (item.label === "Services") {
              return (
                <div
                  key={item.to}
                  ref={svcRef}
                  className="relative"
                  onMouseEnter={() => setSvcOpen(true)}
                  onMouseLeave={() => setSvcOpen(false)}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={svcOpen}
                    onClick={() => setSvcOpen((v) => !v)}
                    className={`${linkBase} inline-flex items-center gap-1.5 cursor-default`}
                  >
                    {item.label}
                    <svg
                      viewBox="0 0 10 6"
                      className={`h-[6px] w-[10px] transition-transform duration-200 ${
                        svcOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <path
                        d="M1 1l4 4 4-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-[opacity,transform] duration-200 ease-out ${
                      svcOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div className="rounded-2xl border border-steel/20 bg-onyx/90 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(45,49,66,0.25)] p-2 min-w-[220px]">
                      <Link
                        to={item.to}
                        className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-steel hover:bg-steel/5 transition-colors group"
                        onClick={navClick(item.to, () => setSvcOpen(false))}
                      >
                        <span>All services</span>
                        <span className="text-steel/40 group-hover:text-velocity group-hover:translate-x-0.5 transition-all">
                          →
                        </span>
                      </Link>
                      <div className="my-1 h-px bg-steel/10" />
                      {item.children?.map((c) => (
                        <Link
                          key={c}
                          to={item.to}
                          hash="services-grid"
                          className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-steel hover:bg-steel/5 hover:text-velocity transition-colors group"
                          onClick={navClick(item.to, () => setSvcOpen(false), "services-grid")}
                        >
                          <span className="h-1 w-1 rounded-full bg-steel/30 group-hover:bg-velocity transition-colors" />
                          {c}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={item.to}
                to={item.to}
                className={linkBase}
                activeProps={{ className: linkActive }}
                activeOptions={{ exact: item.to === "/" }}
                onClick={navClick(item.to)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={PHONE_HREF}
          aria-label={`Call us at ${PHONE}`}
          className="hidden md:inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest bg-velocity text-onyx px-5 py-2.5 hover:bg-steel transition-colors pointer-events-auto"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
          Call Us
        </a>

        {/* Hamburger / X toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative z-[60] h-10 w-10 rounded-full border border-steel/20 bg-onyx/60 backdrop-blur-md pointer-events-auto flex items-center justify-center"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {/* Two-bar hamburger that morphs into X */}
          <span
            aria-hidden="true"
            className={`absolute block h-[1.5px] w-4 bg-steel transition-transform duration-300 ease-out ${
              open ? "rotate-45" : "-translate-y-[4px]"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute block h-[1.5px] w-4 bg-steel transition-transform duration-300 ease-out ${
              open ? "-rotate-45" : "translate-y-[4px]"
            }`}
          />
        </button>
      </div>

      {/* Mobile sidebar — slides in from the right */}
      <div
        className={`md:hidden fixed inset-0 z-[55] transition-opacity duration-300 ease-out ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-steel/40 backdrop-blur-sm"
          tabIndex={open ? 0 : -1}
        />

        {/* Side panel */}
        <aside
          ref={sidebarRef}
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-onyx border-l border-steel/15 shadow-[-20px_0_60px_-20px_rgba(45,49,66,0.25)] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          {/* Panel header spacer (matches the main header height) */}
          <div className="h-16 border-b border-steel/10 flex items-center px-6">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50">
              Menu
            </span>
          </div>

          {/* Nav items */}
          <nav className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-1">
            {nav.map((item) => {
              if (item.label === "Services") {
                return (
                  <div key={item.to} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={svcMobileOpen}
                      onClick={() => setSvcMobileOpen((v) => !v)}
                      tabIndex={open ? 0 : -1}
                      className="w-full flex items-center justify-between py-3 font-sans font-light text-2xl text-steel text-left"
                    >
                      <span>{item.label}</span>
                      <span
                        className={`inline-flex h-8 w-8 rounded-full border border-steel/20 items-center justify-center transition-colors ${
                          svcMobileOpen ? "bg-velocity border-velocity text-onyx" : ""
                        }`}
                      >
                        <svg
                          viewBox="0 0 10 6"
                          className={`h-[6px] w-[10px] transition-transform duration-200 ${
                            svcMobileOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        >
                          <path
                            d="M1 1l4 4 4-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                    <div
                      className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
                        svcMobileOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="pl-4 pb-2 flex flex-col gap-1 border-l border-steel/15">
                        <Link
                          to={item.to}
                          onClick={navClick(item.to, closeAll)}
                          tabIndex={open && svcMobileOpen ? 0 : -1}
                          className="flex items-center justify-between text-base font-medium text-steel py-2 hover:text-velocity transition-colors"
                        >
                          <span>All services</span>
                          <span className="text-steel/40">→</span>
                        </Link>
                        {item.children?.map((c) => (
                          <Link
                            key={c}
                            to={item.to}
                            hash="services-grid"
                            onClick={navClick(item.to, closeAll, "services-grid")}
                            tabIndex={open && svcMobileOpen ? 0 : -1}
                            className="flex items-center gap-2 text-base text-steel py-2 hover:text-velocity transition-colors"
                          >
                            <span className="h-1 w-1 rounded-full bg-steel/30" />
                            {c}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={navClick(item.to, closeAll)}
                  tabIndex={open ? 0 : -1}
                  className="py-3 font-sans text-2xl text-steel hover:text-velocity transition-colors"
                  activeProps={{
                    className: "py-3 font-sans text-2xl text-velocity",
                  }}
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Bottom CTA */}
          <div className="px-6 py-6 border-t border-steel/10 space-y-4">
            <a
              href={PHONE_HREF}
              onClick={closeAll}
              tabIndex={open ? 0 : -1}
              aria-label={`Call us at ${PHONE}`}
              className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-velocity text-onyx px-5 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-steel transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
              Call Us
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50 text-center">
              {LOCATION_TAG}
            </p>
          </div>
        </aside>
      </div>
    </header>
  );
}
