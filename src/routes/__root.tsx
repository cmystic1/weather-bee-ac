import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SmoothScrollProvider } from "@/lib/smoothScroll";
import { useReveal } from "@/lib/useReveal";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { FloatingCTA } from "@/components/FloatingCTA";

function NotFoundComponent() {
  return (
    <div className="container-edge min-h-[calc(100svh-12rem)] flex items-center justify-center py-24">
      <div className="max-w-xl text-center">
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="h-px w-10 bg-steel/40" />
          <span className="font-mono text-[0.7rem] tracking-[0.28em] uppercase text-steel/60">
            404
          </span>
          <span className="h-px w-10 bg-steel/40" />
        </div>
        <h1 className="font-sans font-light leading-[1.05] tracking-tight text-[clamp(2rem,4.5vw,3.75rem)] text-steel">
          Page not <span className="text-velocity">found.</span>
        </h1>
        <p className="mt-6 text-steel/70 leading-relaxed max-w-md mx-auto text-sm md:text-base">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved. Head back home
          or reach out if you think something&rsquo;s broken.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full bg-velocity text-onyx px-6 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-steel transition-colors"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
            Return Home
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-steel/70 hover:text-steel border-b border-steel/20 hover:border-steel pb-1 transition-colors"
          >
            Contact us →
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Comfort Pro HVAC — Heating & Air Conditioning Service" },
      {
        name: "description",
        content:
          "Locally owned HVAC company providing reliable heating, cooling, and ductwork services.",
      },
      { name: "author", content: "Comfort Pro HVAC" },
      { property: "og:title", content: "Comfort Pro HVAC — Heating & Air Conditioning Service" },
      {
        property: "og:description",
        content: "Don't Worry Bee Happy",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "icon", type: "image/avif", href: "/logo.avif" },
      { rel: "apple-touch-icon", href: "/logo.avif" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Geist+Mono:wght@400;500;600&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  useReveal();
  return (
    <ErrorBoundary>
      <SmoothScrollProvider>
        <a href="#main" className="skip-to-content">
          Skip to content
        </a>
        <div className="noise-overlay" aria-hidden="true" />
        <SiteHeader />
        <main id="main" className="pt-16">
          <Outlet />
        </main>
        <SiteFooter />
        <FloatingCTA />
      </SmoothScrollProvider>
    </ErrorBoundary>
  );
}
