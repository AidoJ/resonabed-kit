import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BedSingle, ClipboardList, Tablet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVideo, heroPosterUrl } from "@/components/hero-video";
import { BusinessRevenueCalculator } from "@/components/roi-calculator";
import { TestimonialSection } from "@/components/testimonial-section";
import { PackageCard } from "@/components/package-card";
import { KitShowcase } from "@/components/kit-showcase";
import sessionPhoto from "@/assets/resonabed-hero-1536-img.webp";
import {
  FaqList,
  LandingFooter,
  LandingHero,
  SectionHeading,
  StickyMobileAction,
} from "@/components/landing-shell";
import { THERAPIST_TESTIMONIALS } from "@/lib/testimonials";
import {
  ORDER_DEPOSIT_CENTS,
  PACKAGES,
  applyPricing,
  money,
  type KitPricing,
} from "@/lib/packages";
import { getKitPricing } from "@/lib/pricing.functions";
import { FITTING_TIME, packageKitList } from "@/lib/kit-contents";
import { CARD_DESCRIPTIONS } from "@/lib/package-structured-data";
import { WELLBEING_DISCLAIMER, faqByQuestion } from "@/lib/site-faq";
import { useHeroOutOfView } from "@/hooks/use-hero-out-of-view";
import { openCalendlyPopup } from "@/lib/calendly";
import { track, validateUtmSearch } from "@/lib/funnel-track";

/**
 * Ad landing page for practitioners (Facebook, Instagram, flyers, the car QR
 * code via /car). One path, no site navigation, kept out of search so it
 * never competes with the homepage.
 */

const TITLE = "Add vibroacoustic therapy to your practice | Resonabed";
const DESCRIPTION =
  "Turn the treatment table you already own into a vibroacoustic therapy bed. Equipment, session app, bookable webpage and flyers. Book a free demo.";

const FAQ = faqByQuestion([
  "Which tables are compatible?",
  "How long does setup take?",
  "How do payments and dispatch work?",
  "What about the app and music licence?",
  "Who should not use a session?",
  "What warranty and support are included?",
]);

export const Route = createFileRoute("/start")({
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
  component: PractitionerLanding,
});

function PractitionerLanding() {
  const fetchPricing = useServerFn(getKitPricing);
  const { pricing: serverPricing } = Route.useLoaderData();
  const { data: pricing } = useQuery({
    queryKey: ["kit-pricing"],
    queryFn: () => fetchPricing(),
    staleTime: 5 * 60_000,
    initialData: serverPricing,
  });
  const pkgs = pricing?.packages ?? PACKAGES;
  const depositCents = pricing?.depositCents ?? ORDER_DEPOSIT_CENTS;
  const { heroEndRef, out } = useHeroOutOfView();

  useEffect(() => {
    track("ViewContent", { content_name: "Practitioner landing page" });
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <LandingHero>
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-4 md:px-10 md:pb-24 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col justify-center">
            <span className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-white/75">
              For massage therapists and wellness practitioners
            </span>
            <h1 className="max-w-[16ch] text-4xl font-light leading-[1.08] sm:text-5xl xl:text-6xl">
              Add a new service to the table you already own.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Resonabed turns a compatible timber-base treatment table into a vibroacoustic therapy
              (VAT) bed. Your client lies down, puts on headphones, and feels the music as gentle
              vibration through the table.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                onClick={openCalendlyPopup}
                className="h-12 rounded-full bg-white px-7 text-[15px] font-medium text-brand-indigo hover:bg-white/90"
              >
                Book a free demo
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
              <a href="#packages">
                <Button
                  variant="outline"
                  className="h-12 rounded-full border-white/30 bg-transparent px-7 text-[15px] font-medium text-white hover:bg-white/10 hover:text-white"
                >
                  See packages and prices
                </Button>
              </a>
            </div>
            <p className="mt-5 max-w-xl text-sm text-white/65">
              In-person demos in Brisbane, the Gold Coast and the Sunshine Coast. Online
              walkthroughs everywhere else.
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

      {/* WHY */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <SectionHeading
          eyebrow="Why practitioners add it"
          title="A new service without a new room."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: BedSingle,
              title: "Use the table you already have.",
              body: `The kit fits under a compatible timber-base table in ${FITTING_TIME}, with setup videos in the app. Or choose Platinum and start with a fully fitted table.`,
            },
            {
              icon: Tablet,
              title: "The app runs the session.",
              body: "Screening, session choice, playback and timing in one place. It supports your judgement, it doesn't replace it.",
            },
            {
              icon: ClipboardList,
              title: "Everything to launch it.",
              body: "Business packages include a bookable clinic webpage, the business app and 100 marketing flyers personalised for your practice.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-8 shadow-soft">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand-violet-strong">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-medium text-brand-indigo">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT'S IN THE KIT (product photos) */}
      <KitShowcase />

      {/* REVENUE */}
      <BusinessRevenueCalculator
        packages={{ essentials: pkgs.essentials, pro: pkgs.pro, platinum: pkgs.platinum }}
      />

      {/* PROOF */}
      <TestimonialSection
        id="therapist-testimonials"
        title="What the therapists say."
        items={THERAPIST_TESTIMONIALS}
        emptyNote="Therapist testimonials are on their way."
        tinted
      />

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-[1.75rem] border border-border shadow-soft">
            <img
              src={sessionPhoto}
              alt="A client resting on a Resonabed vibroacoustic table during a session"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading eyebrow="How it works" title="From box to first session." />
            <ol className="mt-10 space-y-5">
              {[
                {
                  n: "01",
                  title: "Fit the kit",
                  body: `Mount the two tactile transducers under your table and connect the amplifier. Allow ${FITTING_TIME}.`,
                },
                {
                  n: "02",
                  title: "Set up the app",
                  body: "Add your services and open bookings on your own clinic webpage.",
                },
                {
                  n: "03",
                  title: "Run the session",
                  body: "Your client rests on the table with headphones on. Each track pairs a Solfeggio tone you hear with low-frequency vibration between 25 and 120 Hz that you feel.",
                },
              ].map((s) => (
                <li key={s.n} className="flex gap-5 rounded-2xl bg-card p-6 shadow-soft">
                  <div className="text-xs font-medium tracking-[0.24em] text-brand-violet-strong">
                    {s.n}
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-brand-indigo">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="scroll-mt-6 bg-secondary/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Packages"
            title="Basic, Pro and Platinum."
            intro={`Reserve with a refundable ${money(depositCents)} deposit. Shipping is quoted when you reserve and charged with your balance.`}
            center
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <PackageCard
              name="Basic"
              packageKey="essentials"
              pkg={pkgs.essentials}
              depositCents={depositCents}
              tagline="Use your own table and device."
              description={CARD_DESCRIPTIONS.essentials}
              features={packageKitList("essentials")}
            />
            <PackageCard
              name="Pro"
              packageKey="pro"
              pkg={pkgs.pro}
              depositCents={depositCents}
              highlighted
              tagline="Your table, plus a dedicated tablet."
              description={CARD_DESCRIPTIONS.pro}
              features={packageKitList("pro")}
            />
            <PackageCard
              name="Platinum"
              packageKey="platinum"
              pkg={pkgs.platinum}
              depositCents={depositCents}
              tagline="Start with a fully fitted table."
              description={CARD_DESCRIPTIONS.platinum}
              features={packageKitList("platinum")}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-20 md:px-10 md:py-24">
        <SectionHeading eyebrow="Questions" title="Before you decide." center />
        <FaqList items={FAQ} />
      </section>

      {/* DEMO */}
      <section className="bg-brand-ink py-20 text-white md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <h2 className="text-3xl font-light md:text-4xl">Feel it for yourself.</h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/75">
            A page can't show you sound you feel. Book a free, no-obligation demo in Brisbane, the
            Gold Coast or the Sunshine Coast, or an online walkthrough of the equipment and app.
          </p>
          <Button
            type="button"
            onClick={openCalendlyPopup}
            className="mt-8 h-12 rounded-full bg-white px-8 text-[15px] font-medium text-brand-indigo hover:bg-white/90"
          >
            Book a free demo
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-6 py-8 text-center text-xs leading-relaxed text-muted-foreground">
        {WELLBEING_DISCLAIMER}
      </p>
      <LandingFooter />
      <div className="h-20 md:hidden" aria-hidden />
      <StickyMobileAction show={out} label="Book a free demo" onClick={openCalendlyPopup} />
    </main>
  );
}
