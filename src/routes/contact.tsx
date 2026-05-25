/* ─────────────────────────────────────────────────────────────────────────
 * CONTACT PAGE — HVAC Template
 *
 * Placeholders to search-and-replace:
 *   Company name .... "Weather Bee AC and Heating LLC"
 *   Phone ........... "+1 (555) 123-4567"  /  tel:+15551234567
 *   Address ......... "City, State, USA"
 *   Maps query ...... "City+State+USA"
 *   Maps link ....... update href for Google Maps directions
 *   Service area .... "United States"
 * ───────────────────────────────────────────────────────────────────────── */

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SectionLabel } from "@/components/SectionLabel";

// ── Placeholders ──
const COMPANY_NAME = "Weather Bee AC and Heating LLC";
const ADDRESS = "City, State, USA";
const MAPS_QUERY = "Weather+Bee+AC+and+Heating+LLC";
const MAPS_LINK = "https://www.google.com/maps/place/Weather+Bee+AC+and+Heating+LLC/@33.4786249,-111.6678275,754021m/data=!3m2!1e3!4b1!4m6!3m5!1s0x4c8b4ff1e4628ea7:0xa6c751b558c21d7c!8m2!3d33.4786249!4d-111.6678276!16s%2Fg%2F11nbw7s6gg?entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D"; const SERVICE_AREA = "United States";
const LOCATION_TAG = "City · State · US";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${COMPANY_NAME}` },
      {
        name: "description",
        content: `Get a free quote from ${COMPANY_NAME}. Reliable HVAC services in your area.`,
      },
      { property: "og:title", content: `Contact — ${COMPANY_NAME}` },
      { property: "og:description", content: "Get a free quote for HVAC services." },
    ],
  }),
  component: ContactPage,
});

const FIELDS = [
  { label: "Name", type: "text", name: "name" },
  { label: "Email *", type: "email", name: "email", required: true },
  { label: "Phone", type: "tel", name: "phone" },
  { label: "Address (Street, City, Zip Code)", type: "text", name: "address" },
] as const;

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      {/* Banner — minimal */}
      <section className="container-edge pt-20 md:pt-28 pb-14 md:pb-20 hairline-bottom">
        <div className="reveal-item">
          <SectionLabel className="mb-6">Contact</SectionLabel>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h1 className="font-sans font-light leading-[1] tracking-tight text-[clamp(2rem,4.5vw,4rem)] text-steel">
              Get in <span className="text-velocity">Touch.</span>
            </h1>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50">
              {LOCATION_TAG}
            </p>
          </div>
        </div>
      </section>

      {/* Contact details + Form — two columns, aligned */}
      <section className="container-edge py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
          {/* Left — contact details */}
          <div className="md:col-span-5 flex flex-col gap-10 reveal-item">
            <div>
              <SectionLabel className="mb-4">Get a Free Quote</SectionLabel>
              <h2 className="font-sans font-light leading-[1.1] tracking-tight text-[clamp(1.75rem,3.5vw,2.75rem)] text-steel">
                Ready for a <span className="text-velocity">free quote?</span>
              </h2>
              <p className="mt-5 max-w-md text-steel/70 leading-relaxed text-sm md:text-base">
                Let us know the details of what you are looking for, and we&rsquo;ll contact you with a quote.
              </p>
            </div>

            <div>
              <SectionLabel className="mb-4">Better yet, see us in person</SectionLabel>
              <p className="text-steel/80 leading-relaxed max-w-md text-sm md:text-base">
                We stay in constant communication with our customers until the job is done. Drop us a line for a free
                quote, questions, or special requests.
              </p>
            </div>

            <div className="hairline-top pt-8 space-y-5">
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50 mb-2">Address</p>
                <p className="text-steel/90 text-base">{ADDRESS}</p>
              </div>
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50 mb-2">Directions</p>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-velocity hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50 mb-2">Coverage</p>
                <p className="text-steel/80 text-sm">{SERVICE_AREA}</p>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="md:col-span-7 md:col-start-6 lg:col-start-7 reveal-item">
            <div className="rounded-3xl bg-silver/25 p-6 md:p-10">
              {submitted ? (
                <div>
                  <SectionLabel className="mb-4">Sent</SectionLabel>
                  <h3 className="font-sans font-light text-2xl md:text-3xl tracking-tight text-steel mb-3">
                    We&rsquo;ll contact you with a quote.
                  </h3>
                  <p className="text-steel/70 text-sm md:text-base">
                    We stay in constant communication with our customers until the job is done.
                  </p>
                </div>
              ) : (
                <form
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <SectionLabel>Quote form</SectionLabel>

                  {FIELDS.map((f) => (
                    <label key={f.name} className="block">
                      <span className="font-mono text-xs uppercase tracking-widest text-steel/50">
                        {f.label}
                      </span>
                      <input
                        type={f.type}
                        name={f.name}
                        required={"required" in f ? f.required : false}
                        className="mt-2 w-full bg-transparent border-b border-steel/30 py-3 focus:outline-none focus:border-velocity transition-colors"
                      />
                    </label>
                  ))}

                  <label className="block">
                    <span className="font-mono text-xs uppercase tracking-widest text-steel/50">
                      Attach Files
                    </span>
                    <input
                      type="file"
                      multiple
                      className="mt-2 w-full text-sm text-steel/70 file:mr-4 file:py-2 file:px-4 file:border file:border-steel/30 file:bg-transparent file:text-steel file:font-mono file:text-xs file:uppercase file:tracking-widest hover:file:bg-velocity hover:file:text-onyx hover:file:border-velocity transition-colors"
                    />
                    <span className="block mt-1 font-mono text-[10px] uppercase tracking-widest text-steel/40">
                      Attachments (0)
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-velocity text-onyx px-6 py-4 font-mono text-xs uppercase tracking-widest hover:bg-steel transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
                    Send Quote Request
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </button>

                  <p className="text-[10px] text-steel/40 leading-relaxed">
                    This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full-width map — flush against footer */}
      <section className="w-full -mb-4 md:-mb-6">
        <iframe
          title={`${COMPANY_NAME} — ${ADDRESS}`}
          src={`https://maps.google.com/maps?q=${MAPS_QUERY}&ll=33.4786249,-111.6678276&t=m&z=14&output=embed&iwloc=near`}
          className="w-full h-[360px] md:h-[480px] block border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </div>
  );
}
