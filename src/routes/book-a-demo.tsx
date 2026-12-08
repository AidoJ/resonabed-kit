import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LandingFooter } from "@/components/landing-shell";
import logo from "@/assets/resonabed-logo.svg.asset.json";
import { CALENDLY_URL, calendlyUrlWithUtm, subscribeToBookings } from "@/lib/calendly";
import { captureUtm, track, validateUtmSearch } from "@/lib/funnel-track";
import { absoluteUrl, breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

const TITLE = "Book a free Resonabed demo | In-person or online";
const DESCRIPTION = "Book a free, no-obligation Resonabed demonstration in Brisbane, the Gold Coast or Sunshine Coast, or an online product walkthrough.";

export const Route = createFileRoute("/book-a-demo")({
  staticData: { sitemap: true },
  validateSearch: validateUtmSearch,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/book-a-demo") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/book-a-demo") }],
    scripts: [jsonLdScript(breadcrumbJsonLd([{ name: "Book a demo", path: "/book-a-demo" }]))],
  }),
  component: BookDemoPage,
});

function BookDemoPage() {
  const [bookingUrl, setBookingUrl] = useState<string | null>(null);
  useEffect(() => {
    captureUtm();
    const url = new URL(calendlyUrlWithUtm());
    url.searchParams.set("embed_domain", window.location.hostname);
    url.searchParams.set("embed_type", "Inline");
    setBookingUrl(url.toString());
    track("DemoFormOpened");
    return subscribeToBookings();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-6">
          <Link to="/" aria-label="Resonabed home">
            <img src={logo.url} alt="Resonabed" className="h-12 w-auto sm:h-16" />
          </Link>
          <Button asChild variant="ghost">
            <Link to="/"><ArrowLeft className="h-4 w-4" /> Back to website</Link>
          </Button>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h1 className="text-center text-3xl font-light text-brand-indigo sm:text-4xl">Book a Resonabed demo</h1>
        <p className="mx-auto mt-4 max-w-2xl text-center leading-relaxed text-muted-foreground">
          Choose an in-person demonstration in Brisbane, the Gold Coast or Sunshine Coast,
          or an online product walkthrough. Free, with no obligation.
        </p>
        <div className="mt-8 min-h-[760px]">
          {bookingUrl ? (
            <iframe title="Book your Resonabed demo" src={bookingUrl} className="h-[820px] w-full border-0 sm:h-[760px]" />
          ) : (
            <p role="status" className="py-16 text-center text-muted-foreground">Loading booking form…</p>
          )}
        </div>
        <div className="mt-4 flex justify-center">
          <Button asChild variant="outline">
            <a href={bookingUrl ?? CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              Open in Calendly <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>
      <LandingFooter />
    </main>
  );
}