import { Link } from "@tanstack/react-router";
import { SectionLabel } from "@/components/SectionLabel";

// ── Placeholders — search-and-replace with the client's real details ──
const COMPANY_NAME = "Weather Bee AC and Heating LLC";
const TAGLINE = "Locally owned HVAC company providing reliable heating, cooling, and ductwork services.";
const ADDRESS = "City, State, USA";
const MAPS_QUERY = "Weather+Bee+AC+and+Heating+LLC";
const LOCATION_TAG = "Serving the United States";

const quickLinks = [
  { to: "/", label: "Index" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  // { to: "/blog", label: "Blog" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const services = ["AC Repair", "Heater Repair", "Thermostat", "Coil Cleaning", "Installation"] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="hairline-top bg-silver/25 mt-4 md:mt-6">
      {/* Top — big wordmark */}
      <div className="container-edge pt-20 md:pt-28 pb-12 md:pb-16 hairline-bottom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div className="flex items-center gap-5">
            <div className="relative h-16 w-16 md:h-20 md:w-20 rounded-full border border-steel/25 bg-steel flex items-center justify-center shrink-0">
              <img
                src="/logo.avif"
                alt={COMPANY_NAME}
                loading="lazy"
                className="w-8 h-8 md:w-10 md:h-10"
              />
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-velocity" />
            </div>
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-steel/60 mb-2">
                {COMPANY_NAME}
              </p>
              <h2 className="font-sans font-light leading-[1] tracking-tight text-[clamp(2rem,4.5vw,3.5rem)] text-steel">
                Don't Worry <span className="text-velocity">Bee</span> Happy
              </h2>
            </div>
          </div>

          <Link
            to="/contact"
            className="group inline-flex items-center self-start md:self-auto"
          >
            <span className="rounded-full border border-steel/30 px-6 py-3 font-mono text-xs uppercase tracking-widest group-hover:bg-velocity group-hover:border-velocity group-hover:text-onyx transition-colors">
              Get a Free Quote
            </span>
            <span className="ml-2 flex h-11 w-11 items-center justify-center rounded-full border border-steel/30 group-hover:bg-velocity group-hover:border-velocity group-hover:text-onyx transition-colors">
              →
            </span>
          </Link>
        </div>
      </div>

      {/* Middle — quicklinks grid */}
      <div className="container-edge py-14 md:py-20 grid grid-cols-2 md:grid-cols-12 gap-y-12 gap-x-8">
        <div className="col-span-2 md:col-span-4">
          <SectionLabel className="mb-5">About</SectionLabel>
          <p className="text-steel/70 leading-relaxed max-w-xs text-sm">
            {TAGLINE}
          </p>
        </div>

        <div className="md:col-span-3">
          <SectionLabel className="mb-5">Quick Links</SectionLabel>
          <ul className="space-y-3">
            {quickLinks.map((i) => (
              <li key={i.to}>
                <Link
                  to={i.to}
                  className="group inline-flex items-center gap-2 text-sm text-steel/80 hover:text-velocity transition-colors"
                >
                  <span className="h-px w-3 bg-steel/30 group-hover:w-5 group-hover:bg-velocity transition-all" />
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <SectionLabel className="mb-5">Services</SectionLabel>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="text-sm text-steel/80 hover:text-velocity transition-colors"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-3">
          <SectionLabel className="mb-5">Contact</SectionLabel>
          <address className="not-italic space-y-3 text-sm text-steel/80">
            <div>{ADDRESS}</div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-velocity hover:underline"
            >
              Get directions →
            </a>
          </address>
        </div>
      </div>

      {/* Bottom — copyright bar */}
      <div className="hairline-top">
        <div className="container-edge py-5 flex flex-col md:flex-row justify-between gap-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-steel/50">
          <span>© {year} {COMPANY_NAME} — All Rights Reserved.</span>
          <span>{LOCATION_TAG}</span>
        </div>
      </div>
    </footer>
  );
}
