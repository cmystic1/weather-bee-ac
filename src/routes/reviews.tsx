import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionLabel } from "@/components/SectionLabel";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?sca_esv=954a16bda8dfd6ee&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOa7xD-h8tC4ZEZvP_vkit_brRqKm9FhbYaaBiIw7MY4lprF7hb-ZxTGjOgt6AclDXhz9qM2zl_rhR3VqFcLANBOtmQurJw5lq46_bMHPW3KB239E3g%3D%3D&q=Weather+Bee+AC+and+Heating+LLC+Reviews";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Weather Bee AC" },
      {
        name: "description",
        content: "See what our customers say about our HVAC services.",
      },
      { property: "og:title", content: "Reviews — Weather Bee AC" },
      { property: "og:description", content: "See what our customers say about our HVAC services." },
    ],
  }),
  component: ReviewsPage,
});

const reviews = [
  {
    name: "Mark Lanier",
    rating: 5,
    text: "When you have an A/C emergency in Phx's sweltering heat, this is the team to call... their experience, quick response & fair pricing is what you need to get back in the cool zone. I was glad I called them & you will be too.",
  },
  {
    name: "Sarai Vazquez",
    rating: 5,
    text: "What an awesome job, they came out and did a great and efficient job fixing my ac. The house feels colder than it ever has. They also have great pricing, I called 3 other HVAC companies and Weather Bee gave me the most affordable and honest quote. I would absolutely recommend them to my friends and family.",
  },
  {
    name: "Vanessa Granillo",
    rating: 5,
    text: "Finally found a trustworthy and reliable AC company!! My drain pipe was clogged, and they showed up and fixed it for free! It was all done in less than 15 minutes! Dealing with them was quick, easy and hassle free. Definitely using their services again.",
  },
  {
    name: "Stephanie Keller",
    rating: 5,
    text: "Fabulous!! I was without ac mid summer and Anthony had the ac up and running within about 20 minutes from arrival. Thankfully it was an easy repair but I can't thank Anthony enough for being my life saver that day.",
  },
  {
    name: "Quentin Blue",
    rating: 5,
    text: "This company was super easy to work with, very fast and efficient. Showed up at the time that was scheduled and did a very good job on the installation. My house is the coldest it's ever been. Very satisfied.",
  },
  {
    name: "Darryl Caraway Jr",
    rating: 5,
    text: "I love the service that Weather Bee provided. Their technicians were very friendly and thorough. Great company, great values, great employees, and great job on fixing my ac. I'm very pleased and highly recommend them.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < count ? "text-velocity" : "text-steel/20"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewsPage() {
  return (
    <div>
      <section className="container-edge pt-20 md:pt-28 pb-14 md:pb-20 hairline-bottom">
        <div className="reveal-item">
          <SectionLabel className="mb-6">Reviews</SectionLabel>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h1 className="font-sans font-light leading-[1] tracking-tight text-[clamp(2rem,4.5vw,4rem)] text-steel">
              What Our Customers <span className="text-velocity">Say.</span>
            </h1>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-steel/50">
              Google Reviews
            </p>
          </div>
        </div>
      </section>

      <section className="container-edge py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {reviews.map((r, i) => (
            <article
              key={i}
              className="rounded-xl border border-steel/10 bg-silver p-6 flex flex-col gap-5 reveal-item"
            >
              <Stars count={r.rating} />
              <p className="text-steel/80 text-sm leading-relaxed flex-1 italic">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <span className="h-10 w-10 rounded-full bg-velocity text-onyx flex items-center justify-center font-sans font-medium text-sm shrink-0">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <span className="block font-sans text-sm font-medium text-steel">
                    {r.name}
                  </span>
                  <span className="block font-mono text-[0.6rem] uppercase tracking-[0.22em] text-steel/40">
                    Google Review
                  </span>
                </div>
              </div>
            </article>
          ))}

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-velocity/30 bg-silver p-6 flex items-center justify-center reveal-item group hover:border-velocity transition-colors"
          >
            <span className="font-sans font-light text-2xl md:text-3xl tracking-tight text-velocity group-hover:gap-4 inline-flex items-center gap-2 transition-all">
              Read All Reviews <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </span>
          </a>
        </div>
      </section>

      <section className="container-edge py-10 md:py-14">
        <div className="rounded-3xl bg-silver/30 p-8 md:p-10 lg:p-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 reveal-item">
          <div className="flex-1 min-w-0">
            <SectionLabel className="mb-4">Your experience matters</SectionLabel>
            <h3 className="font-sans font-light leading-[1.1] tracking-tight text-[clamp(1.5rem,3vw,2.25rem)] text-steel">
              Ready to experience the <span className="text-velocity">Weather Bee difference?</span>
            </h3>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-velocity text-onyx px-6 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-steel transition-colors shrink-0 self-start md:self-auto"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
            Get a Free Quote
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
