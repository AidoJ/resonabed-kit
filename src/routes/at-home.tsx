import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVideo, heroPosterUrl } from "@/components/hero-video";
import { TestimonialSection } from "@/components/testimonial-section";
import { HomeOrderPanel } from "@/components/home-order-panel";
import { kitImages } from "@/components/kit-card";
import sessionPhoto from "@/assets/resonabed-hero-1536-img.webp";
import jblHeadphones from "@/assets/jbl-tune-530-headphones-transparent.png";
import {
  FaqList,
  LandingFooter,
  LandingHero,
  SectionHeading,
  StickyMobileAction,
} from "@/components/landing-shell";
import { CLIENT_TESTIMONIALS } from "@/lib/testimonials";
import {
  ORDER_DEPOSIT_CENTS,
  PACKAGES,
  applyPricing,
  money,
  type KitPricing,
} from "@/lib/packages";
import { getKitPricing } from "@/lib/pricing.functions";
import { packageKitList } from "@/lib/kit-contents";
import { CARD_DESCRIPTIONS } from "@/lib/package-structured-data";
import { WELLBEING_DISCLAIMER, faqByQuestion } from "@/lib/site-faq";
import { useHeroOutOfView } from "@/hooks/use-hero-out-of-view";
import { openCalendlyPopup } from "@/lib/calendly";
import { track, validateUtmSearch } from "@/lib/funnel-track";

/**
 * Ad landing page for home buyers. One path to the Home package, no site
 * navigation, kept out of search so it never competes with the homepage.
 */

const TITLE = "Vibroacoustic relaxation at home | Resonabed for Home";
const DESCRIPTION =
  "A fully fitted vibroacoustic table for your home, with headphones and the personal Resonabed app. Feel the music as gentle vibration.";

const FAQ = faqByQuestion([
  "Is shipping included?",
  "How do payments and dispatch work?",
  "Are Solfeggio frequencies the same as vibroacoustic therapy?",
  "Can I run a clinic on the Home package?",
  "What warranty and support are included?",
]);

export const Route = createFileRoute("/at-home")({
  staticData: { sitemap: false },
  validateSearch: validateUtmSearch,
  loader: async (): Promise<{ pricing: KitPricing }> => {
    try {
      return { pricing: await getKitPricing() };
    } catch {
      return { pricing: applyPricing([]) };
    }
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: heroPosterUrl }],
  }),
  component: HomeLanding,
});

function scrollToOrder() {
  document.getElementById("order")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function HomeLanding() {
  const fetchPricing = useServerFn(getKitPricing);
  const { pricing: serverPricing } = Route.useLoaderData();
  const { data: pricing } = useQuery({
    queryKey: ["kit-pricing"],
    queryFn: () => fetchPricing(),
    staleTime: 5 * 60_000,
    initialData: serverPricing,
  });
  const home = (pricing?.packages ?? PACKAGES).home;
  const depositCents = pricing?.depositCents ?? ORDER_DEPOSIT_CENTS;
  const { heroEndRef, out } = useHeroOutOfView();

  useEffect(() => {
    track("ViewContent", { content_name: "Home landing page" });
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <LandingHero>
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-4 md:px-10 md:pb-24 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col justify-center">
            <span className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-white/75">
              Resonabed for Home
            </span>
            <h1 className="max-w-[15ch] text-4xl font-light leading-[1.08] sm:text-5xl xl:text-6xl">
              Feel the music, not just hear it.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              A fully fitted vibroacoustic table for your home. Lie down, put on the headphones,
              choose a session, and feel the sound as gentle vibration through the table.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                onClick={scrollToOrder}
                className="h-12 rounded-full bg-white px-7 text-[15px] font-medium text-brand-indigo hover:bg-white/90"
              >
                {money(home.listCents)} · reserve yours
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
              <Button
                type="button"
                onClick={openCalendlyPopup}
                variant="outline"
                className="h-12 rounded-full border-white/30 bg-transparent px-7 text-[15px] font-medium text-white hover:bg-white/10 hover:text-white"
              >
                Book a demo first
              </Button>
            </div>
            <p className="mt-5 max-w-xl text-sm text-white/65">
              Reserve with a refundable {money(depositCents)} deposit. The app and music are
              included for home use with no ongoing cost.
            </p>
          </div>
          <div className="relative flex items-center">
            <div className="relative w-full overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl">
              <HeroVideo />
            </div>
          </div>
        </div>
      </LandingHero>
      <div ref={heroEndRef} aria-hidden />

      {/* WHAT IT IS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="What it is"
            title="Sound you can feel."
            intro="Vibroacoustic therapy (VAT) plays low-frequency sound through the table so you feel it as gentle vibration while music plays in your headphones. Each Resonabed track pairs a Solfeggio tone you hear with a vibroacoustic layer between 25 and 120 Hz that you feel."
          />
          <div className="overflow-hidden rounded-[1.75rem] border border-border shadow-soft">
            <img
              src={sessionPhoto}
              alt="A person resting on a Resonabed vibroacoustic table"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-center text-xl font-light text-brand-indigo md:text-2xl">
            What's in the box
          </h3>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                src: kitImages.transducer,
                alt: "Douk Audio tactile transducer",
                label: "2 tactile transducers",
              },
              { src: kitImages.amplifier, alt: "100W Nobsound amplifier", label: "100W amplifier" },
              {
                src: jblHeadphones,
                alt: "White JBL Tune 530 headphones",
                label: "JBL Tune 530 headphones",
              },
              {
                src: kitImages.tablet,
                alt: "10 inch tablet showing the Resonabed app",
                label: '10" tablet with the app',
              },
            ].map((k) => (
              <figure
                key={k.label}
                className="rounded-2xl border border-border bg-card p-4 shadow-soft"
              >
                <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-white">
                  <img
                    src={k.src}
                    alt={k.alt}
                    loading="lazy"
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <figcaption className="mt-3 text-center text-sm font-medium text-brand-indigo">
                  {k.label}
                </figcaption>
              </figure>
            ))}
          </div>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
            {packageKitList("home").map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-violet-strong" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-center text-xs leading-relaxed text-muted-foreground">
          Research into vibroacoustic therapy has looked at relaxation, stress and sleep. The
          studies did not test Resonabed and individual experiences vary.{" "}
          <Link to="/research" className="underline underline-offset-4 hover:text-brand-indigo">
            See the research
          </Link>
          .
        </p>
      </section>

      {/* PROOF */}
      <TestimonialSection
        id="client-testimonials"
        title="What people say."
        items={CLIENT_TESTIMONIALS}
        emptyNote="Testimonials are on their way."
        tinted
      />

      {/* ORDER */}
      <section id="order" className="mx-auto max-w-xl scroll-mt-6 px-6 py-20 md:py-24">
        <SectionHeading
          eyebrow="Resonabed for Home"
          title="Reserve yours."
          intro={CARD_DESCRIPTIONS.home}
          center
        />
        <div className="mt-10">
          <HomeOrderPanel pkg={home} depositCents={depositCents} />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/40 py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <SectionHeading eyebrow="Questions" title="Before you order." center />
          <FaqList items={FAQ} />
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-6 py-8 text-center text-xs leading-relaxed text-muted-foreground">
        {WELLBEING_DISCLAIMER}
      </p>
      <LandingFooter />
      <div className="h-20 md:hidden" aria-hidden />
      <StickyMobileAction show={out} label="Reserve yours" onClick={scrollToOrder} />
    </main>
  );
}
