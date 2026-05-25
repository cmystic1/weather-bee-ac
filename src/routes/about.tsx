import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionLabel } from "@/components/SectionLabel";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Weather Bee AC & Heating" },
      {
        name: "description",
        content:
          "A Christian Value Fellowship, dedicated to serving the Lord and those who need saving from the heat.",
      },
      { property: "og:title", content: "About — Weather Bee AC & Heating" },
      {
        property: "og:description",
        content: "Budget friendly, high quality HVAC service provider based in Phoenix, AZ.",
      },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    n: "01",
    title: "Honest Pricing",
    body: "No hidden fees. Flat rate pricing of $220 for all small repairs including capacitors, contactors, wire repairs, thermostats and relays (+ parts cost at no mark-up).",
  },
  {
    n: "02",
    title: "Christian Values",
    body: "Serving with faith. A Christian Value Fellowship, dedicated to serving the Lord and those who need saving from the heat.",
  },
  {
    n: "03",
    title: "Quality Work",
    body: "Lasting solutions. We utilize purified water with the best equipment available to get the job done correctly — unlike most companies that use unfiltered water, a spray bottle or a hose.",
  },
  {
    n: "04",
    title: "Reliable Service",
    body: "On-time, every time. Weather it Bee rain, sleet, snow, or hail we stand true where others fail.",
  },
];

function AboutPage() {
  return (
    <div>
      <section className="container-edge pt-20 md:pt-28 pb-14 md:pb-20 hairline-bottom">
        <div className="reveal-item">
          <SectionLabel className="mb-6">About</SectionLabel>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h1 className="font-sans font-light leading-[1] tracking-tight text-[clamp(2rem,4.5vw,4rem)] text-steel">
              Who We <span className="text-velocity">Are.</span>
            </h1>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50">
              Phoenix, AZ
            </p>
          </div>
        </div>
      </section>

      <section className="container-edge py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="md:col-span-5 order-2 md:order-1 reveal-item">
            <SectionLabel className="mb-6">About Weather Bee</SectionLabel>
            <p className="font-sans font-light leading-[1.45] tracking-tight text-[clamp(1.1rem,2vw,1.5rem)] text-steel mb-6">
              A Christian Value Fellowship, dedicated to serving the Lord and those who need saving from the heat.{" "}
              <span className="text-velocity">Weather it Bee rain, sleet, snow, or hail</span> we stand true where others fail.
            </p>
            <p className="text-steel/70 text-sm leading-relaxed">
              A budget friendly, high quality service provider. Committed to providing quality work at a low price and helping those in need. Our pricing and quality of work is excellent but our service is divine. Give us a call today and become a BEEliever.
            </p>
          </div>
          <div className="md:col-span-7 order-1 md:order-2 reveal-item">
            <div className="aspect-square w-full max-w-md mx-auto relative overflow-hidden bg-onyx flex items-center justify-center rounded-2xl border border-velocity/40 p-8 md:p-12">
              <img
                src="/logo.avif"
                alt="Weather Bee AC and Heating LLC logo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="hairline-top">
        <div className="container-edge py-16 md:py-24">
          <SectionLabel className="mb-6 reveal-item">Our Services</SectionLabel>
          <p className="text-steel/80 text-sm md:text-base leading-relaxed max-w-3xl mb-4 reveal-item">
            We offer flat rate pricing of <span className="text-velocity font-medium">$220</span> for all small repairs — including capacitors, contactors, wire repairs, thermostats and relays (+ parts cost at no mark-up).
          </p>
          <p className="text-steel/80 text-sm md:text-base leading-relaxed max-w-3xl mb-12 reveal-item">
            We also offer professional, full system cleanings of indoor and outdoor units, including coils at a low cost of <span className="text-velocity font-medium">$325</span> (ask about our Bees Wax Special). Our cleanings are done by a high pressure, professional coil cleaning machine to break up the deepest of dirt and restore the coil to its original finish for better heat transfer, increased efficiency and to extend the life of the equipment.
          </p>
        </div>
      </section>

      <section className="hairline-top">
        <div className="container-edge py-16 md:py-20">
          <SectionLabel className="mb-6 reveal-item">What We BEElieve</SectionLabel>
          <p className="text-steel/70 text-sm leading-relaxed max-w-2xl mb-10 reveal-item">
            Based in Phoenix, AZ, Weather Bee AC &amp; Heating has been serving the community with integrity, transparency, and a commitment to excellence. We BEElieve everyone deserves a comfortable home without being overcharged.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-10">
            {pillars.map((p) => (
              <div key={p.n} className="flex flex-col reveal-item">
                <span className="font-mono text-xs tracking-widest text-steel/40 mb-3">{p.n}</span>
                <h3 className="font-sans font-light text-xl md:text-2xl tracking-tight text-steel mb-3">
                  {p.title}
                </h3>
                <p className="text-sm text-steel/70 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-edge py-10 md:py-14">
        <div className="rounded-3xl bg-silver/30 p-8 md:p-10 lg:p-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 reveal-item">
          <div className="flex-1 min-w-0">
            <SectionLabel className="mb-4">Become a BEEliever</SectionLabel>
            <h3 className="font-sans font-light leading-[1.1] tracking-tight text-[clamp(1.5rem,3vw,2.25rem)] text-steel">
              Ready to experience <span className="text-velocity">divine service?</span>
            </h3>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-velocity text-onyx px-6 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-steel transition-colors shrink-0 self-start md:self-auto"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
            Contact Us
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
