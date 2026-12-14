import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { PackageCard } from "@/components/package-card";
import { getKitPricing } from "@/lib/pricing.functions";
import { applyPricing, type KitPricing } from "@/lib/packages";
import { getUtm, track, validateUtmSearch } from "@/lib/funnel-track";
import { absoluteUrl } from "@/lib/seo";
import { adjustEarningsValue, earningsResult, PRICE_LIMITS, SESSION_LIMITS } from "@/lib/practitioner-earnings";
import logo from "@/assets/resonabed-logo.svg.asset.json";
import hero from "@/assets/practitioner-resting.webp.asset.json";
import demo from "@/assets/practitioner-demo.jpg.asset.json";
import flyer from "@/assets/practitioner-flyers.webp.asset.json";
import figtreeFont from "@/assets/fonts/figtree-latin.woff2.asset.json";
import frauncesFont from "@/assets/fonts/fraunces-soft-latin.woff2.asset.json";
import frauncesItalicFont from "@/assets/fonts/fraunces-soft-italic-latin.woff2.asset.json";

// The typeface the rest of the site uses. /start only needs it inside the checkout dialogs,
// so it is added after the page has painted instead of blocking it (see __root.tsx).
const INTER_STYLESHEET = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap";

const TITLE = "Resonabed for practitioners | Vibroacoustic therapy for your practice";
const DESCRIPTION = "Add vibroacoustic therapy to the treatment table you already own. Kit, session app and marketing in one package. Free demos in Brisbane, Gold Coast and Sunshine Coast.";
const QUESTIONS = [
  ["Will it fit my table?", "Any sturdy timber-base treatment table. The transducers mount under the tabletop. Metal or heavily padded bases don't carry the vibration well. Send us a photo if you're unsure, or choose Platinum."],
  ["How long does setup take?", "1 to 3 hours, depending on how handy you are with tools. Setup videos are in the app."],
  ["Are there ongoing costs?", "Business packages include a 12 month music licence, renewable after that. There are no per-session fees."],
  ["Who shouldn't have a session?", "The app includes a screening step and safe-use guidance you complete with each client before their first session. It supports your professional judgement and doesn't replace it."],
];
export const Route = createFileRoute("/start")({
  staticData: { sitemap: false },
  validateSearch: validateUtmSearch,
  loader: async (): Promise<{ pricing: KitPricing }> => {
    try { return { pricing: await getKitPricing() }; }
    catch { return { pricing: applyPricing([]) }; }
  },
  head: () => ({
    meta: [
      { title: TITLE }, { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" }, { property: "og:url", content: absoluteUrl("/start") },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE }, { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/start") },
      { rel: "preload", as: "image", href: hero.url, fetchPriority: "high" },
      // Figtree and Fraunces are self-hosted (@font-face in styles.css), so no blocking font stylesheet.
      ...[figtreeFont, frauncesFont, frauncesItalicFont].map((font) => ({
        rel: "preload", as: "font", type: "font/woff2", href: font.url, crossOrigin: "anonymous" as const,
      })),
    ],
  }),
  component: PractitionerLanding,
});

function PractitionerLanding() {
  const { pricing } = Route.useLoaderData();
  const [sessions, setSessions] = useState(SESSION_LIMITS.initial);
  const [price, setPrice] = useState(PRICE_LIMITS.initial);
  const result = earningsResult(sessions, price);
  useEffect(() => { track("ViewContent", { content_name: "Practitioner landing page" }); }, []);
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = INTER_STYLESHEET;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);
  return (
    <main className="start-editorial" onClick={(event) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href^="#"]');
      const href = anchor?.getAttribute("href");
      if (!href) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }}>
      <header className="start-wrap start-nav">
        <Link to="/" aria-label="Resonabed home"><img src={logo.url} alt="Resonabed" className="start-logo" width={61} height={46} /></Link>
        <nav aria-label="Page navigation">
          <a className="start-nav-link" href="#how">How it works</a>
          <a className="start-nav-link" href="#included">What's included</a>
          <Button asChild className="start-button start-nav-button"><a href="#demo">Request a demo</a></Button>
        </nav>
      </header>
      <section className="start-wrap start-two start-hero">
        <div>
          <p className="start-eyebrow">For massage therapists and wellness practitioners</p>
          <h1>A second therapy.<br /><em>A new income stream.</em></h1>
          <p className="start-hero-copy">Resonabed turns the treatment table you already own into a vibroacoustic therapy bed. The kit, the session app and your marketing come together in one package.</p>
          <Button asChild className="start-button"><a href="#demo">Book a free demo</a></Button>
          <p className="start-small start-hero-note">Fits your table in 1 to 3 hours. Packages from $1,399.</p>
        </div>
        <figure className="start-hero-image">
          <img src={hero.url} alt="Client resting on a Resonabed table with headphones on" fetchPriority="high" width={1200} height={679} />
          <figcaption>A new service for your treatment room.</figcaption>
        </figure>
      </section>
      <section id="how" className="start-band start-section">
        <div className="start-wrap">
          <h2>An hour your clients can <em>feel</em>.</h2>
          <div className="start-three start-how">
            <div><h3>They check in</h3><p>Your client rates how they're feeling on the tablet, and the app suggests a session.</p></div>
            <div><h3>They lie back</h3><p>A Solfeggio tone plays in the headphones while low vibration between 25 and 120 Hz moves through the table.</p></div>
            <div><h3>The app keeps time</h3><p>It brings the session to a gentle close, so you're free to prepare for what's next.</p></div>
          </div>
        </div>
      </section>
      <section className="start-wrap start-two start-section">
        <div><h2>What it could earn.</h2><p className="start-intro">Set your own numbers. Gross session income only, before your costs.</p></div>
        <div className="start-calculator">
          <div className="start-calculator-row"><span>Sessions a week</span><div className="start-stepper">
            <Button variant="ghost" aria-label="Fewer sessions" disabled={sessions <= SESSION_LIMITS.min} onClick={() => setSessions(v => adjustEarningsValue(v, -1, SESSION_LIMITS))}>−</Button>
            <span>{sessions}</span>
            <Button variant="ghost" aria-label="More sessions" disabled={sessions >= SESSION_LIMITS.max} onClick={() => setSessions(v => adjustEarningsValue(v, 1, SESSION_LIMITS))}>+</Button>
          </div></div>
          <div className="start-calculator-row"><span>Your price per session</span><div className="start-stepper">
            <Button variant="ghost" aria-label="Lower price" disabled={price <= PRICE_LIMITS.min} onClick={() => setPrice(v => adjustEarningsValue(v, -1, PRICE_LIMITS))}>−</Button>
            <span>${price}</span>
            <Button variant="ghost" aria-label="Higher price" disabled={price >= PRICE_LIMITS.max} onClick={() => setPrice(v => adjustEarningsValue(v, 1, PRICE_LIMITS))}>+</Button>
          </div></div>
          <p className="start-result" aria-live="polite">That's <strong>${result.weekly.toLocaleString("en-AU")} a week</strong>. A Pro package ($1,599) would pay for itself in <strong className="start-accent">{result.weeks}</strong>.</p>
        </div>
      </section>
      <section id="included" className="start-white start-section">
        <div className="start-wrap start-two">
          <img className="start-flyer" src={flyer.url} alt="The Resonabed DL flyer printed with a clinic's details" loading="lazy" width={1300} height={1178} />
          <div><h2>Everything to start <em>offering it</em>.</h2><ul className="start-included">
            {["Two tactile transducers and a 100W amplifier", "JBL headphones and 100 disposable covers", "The business app for bookings, check-ins and sessions", "Your own bookable clinic webpage", "100 DL flyers printed with your clinic's details"].map(item => <li key={item}>{item}</li>)}
          </ul></div>
        </div>
      </section>
      <section className="start-wrap start-section start-testimonial">
        <blockquote>“It was quick and easy to fit and I was up and running using the app within a couple of hours… My clients just love it.”</blockquote>
        <p>Clare L., Bowen and Reiki practitioner</p>
      </section>
      <section className="start-band start-section">
        <div className="start-wrap"><h2>Choose how you start.</h2>
          <div className="start-packages">
            <PackageCard presentation="editorial" name="Basic" packageKey="essentials" pkg={pricing.packages.essentials} depositCents={pricing.depositCents} tagline="" features={[]} description="The kit for your own table. Runs on the phone, tablet or laptop you already use." />
            <PackageCard presentation="editorial" name="Pro" packageKey="pro" pkg={pricing.packages.pro} depositCents={pricing.depositCents} tagline="" features={[]} highlighted description="Everything in Basic, plus a dedicated 10 inch tablet set up for sessions." />
            <PackageCard presentation="editorial" name="Platinum" packageKey="platinum" pkg={pricing.packages.platinum} depositCents={pricing.depositCents} tagline="" features={[]} description="Everything in Pro, on a new therapy table fully fitted and tested before it ships." />
          </div>
          <p className="start-small start-package-note">Prices include GST. The $100 deposit holds your order for 30 days and is refundable. Pay the balance in full or over 10 months.</p>
        </div>
      </section>
      <section id="demo" className="start-wrap start-two start-section">
        <img className="start-demo-image" src={demo.url} alt="Client resting on a Resonabed table" loading="lazy" />
        <div><h2>Lie on it <em>before you decide</em>.</h2><p className="start-intro">We come to you in Brisbane, the Gold Coast or the Sunshine Coast for a free demo. Anywhere else, we walk you through it online.</p>
          <Button asChild className="start-button"><Link to="/book-a-demo" search={() => getUtm()}>Book a free demo</Link></Button>
        </div>
      </section>
      <section className="start-wrap start-questions start-section">
        <h2>Questions</h2>
        <div className="start-faq">{QUESTIONS.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
      <footer className="start-footer start-wrap">
        <p>Resonabed is a wellbeing product. It is not a medical device and is not intended to diagnose, treat, cure or prevent any disease.</p>
        <p>Resonabed, Scarborough QLD. <a href="mailto:info@resonabed.com">info@resonabed.com</a></p>
      </footer>
    </main>
  );
}
