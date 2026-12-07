import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BedSingle, Headphones, Moon, Tablet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVideo, heroPosterUrl } from "@/components/hero-video";
import { TestimonialSection } from "@/components/testimonial-section";
import { HomeOrderPanel } from "@/components/home-order-panel";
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
import { CARD_DESCRIPTIONS } from "@/lib/package-structured-data";
import { WELLBEING_DISCLAIMER, faqByQuestion } from "@/lib/site-faq";
import { useHeroOutOfView } from "@/hooks/use-hero-out-of-view";
import { openCalendlyPopup } from "@/lib/calendly";
import { track, validateUtmSearch } from "@/lib/funnel-track";

/**
 * Ad landing page for home buyers. The Home package arrives as a fully fitted
 * table with the tablet and headphones, so this page sells the experience,
 * not the parts. One path to the order panel, no site navigation, kept out of
 * search so it never competes with the homepage.
 */

const TITLE = "Vibroacoustic relaxation at home | Resonabed for Home";
const DESCRIPTION =
  "Your own vibroacoustic table, delivered fully fitted with the tablet, headphones and personal app. Lie down and feel the music as gentle vibration.";

const FAQ = faqByQuestion([
  "Is shipping included?",
  "How do payments and dispatch work?",
  "Are Solfeggio frequencies the same as vibroacoustic therapy?",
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

const SESSION_STEPS = [
  {
    icon: BedSingle,
    title: "Lie down",
    body: "Settle onto your table. It arrives fully fitted, so there is nothing to install.",
  },
  {
    icon: Headphones,
    title: "Headphones on",
    body: "Choose a session on the tablet. Each track pairs a Solfeggio tone you hear with low vibration between 25 and 120 Hz that you feel through the table.",
  },
  {
    icon: Moon,
    title: "Let go",
    body: "The app looks after the timing and brings the session to a gentle close, so you can simply rest.",
  },
];

const READY_TO_USE = [
  { icon: BedSingle, text: "A therapy table, fully fitted and ready to lie on" },
  { icon: Tablet, text: 'A 10" tablet with the personal Resonabed app' },
  { icon: Headphones, text: "JBL Tune 530 headphones" },
  { icon: Moon, text: "App and music for home use, with no renewal fees" },
];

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
              Your own vibroacoustic table, delivered fully fitted and ready to use. Lie down, put
              on the headphones, choose a session, and feel the music as gentle vibration through
              the table.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                onClick={scrollToOrder}
                className="h-12 rounded-full bg-white px-7 text-[15px] font-medium text-brand-indigo hover:bg-white/90"
              >
                Reserve yours
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
              <Button
                type="button"
                onClick={openCalendlyPopup}
                variant="outline"
                className="h-12 rounded-full border-white/30 bg-transparent px-7 text-[15px] font-medium text-white hover:bg-white/10 hover:text-white"
              >
                Book a demo
              </Button>
            </div>
            <p className="mt-5 max-w-xl text-sm text-white/65">
              {money(home.listCents)} incl. GST. Reserve with a refundable {money(depositCents)}{" "}
              deposit.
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

      {/* THE EXPERIENCE */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <SectionHeading
          eyebrow="Your session"
          title="Sound you can feel."
          intro="Vibroacoustic therapy (VAT) plays low-frequency sound through the table while music plays in your headphones. You hear the music and feel it, softly, as you rest."
          center
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {SESSION_STEPS.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="rounded-2xl border border-border bg-card p-8 text-center shadow-soft"
            >
              <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-tint text-brand-violet-strong">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-medium text-brand-indigo">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* PROOF */}
      <TestimonialSection
        id="client-testimonials"
        title="What people say."
        items={CLIENT_TESTIMONIALS}
        emptyNote="Testimonials are on their way."
        tinted
      />

      {/* READY TO USE */}
      <section className="bg-brand-ink py-20 text-white md:py-24">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/60">
              Arrives ready to use
            </p>
            <h2 className="mt-3 text-3xl font-light md:text-4xl">Unpack it, lie down, relax.</h2>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {READY_TO_USE.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[15px] text-white/90">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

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
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Want to feel it before you buy?{" "}
          <button
            type="button"
            onClick={openCalendlyPopup}
            className="font-medium text-brand-indigo underline underline-offset-4 hover:text-brand-violet-strong"
          >
            Book a demo
          </button>
        </p>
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
