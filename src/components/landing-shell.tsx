import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import logoWhite from "@/assets/resonabed-logo-white.svg";

/**
 * Chrome for the ad landing pages (/start, /at-home): logo only, no site
 * navigation, so visitors from an ad stay on one path. A sticky action bar
 * appears on phones once the hero has scrolled away.
 */
export function LandingHeader() {
  return (
    <header className="relative z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <img src={logoWhite} alt="Resonabed" className="h-14 w-auto md:h-16" draggable={false} />
      </div>
    </header>
  );
}

export function LandingHero({ children }: { children: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-brand-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 70% 30%, color-mix(in oklab, var(--brand-violet) 45%, transparent), transparent 65%), radial-gradient(50% 45% at 15% 80%, color-mix(in oklab, var(--brand-indigo) 70%, transparent), transparent 70%)",
        }}
      />
      <div className="relative">
        <LandingHeader />
        {children}
      </div>
    </section>
  );
}

export function StickyMobileAction({
  show,
  label,
  onClick,
}: {
  show: boolean;
  label: string;
  onClick: () => void;
}) {
  if (!show) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <Button type="button" onClick={onClick} className="h-12 w-full rounded-full">
        {label}
      </Button>
    </div>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          Resonabed · Scarborough QLD ·{" "}
          <a href="mailto:info@resonabed.com" className="hover:text-brand-indigo">
            info@resonabed.com
          </a>
        </p>
        <Link to="/" className="hover:text-brand-indigo">
          Visit the full Resonabed website
        </Link>
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-violet-strong">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-light tracking-tight text-brand-indigo md:text-4xl">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-muted-foreground">{intro}</p> : null}
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mt-10 space-y-3">
      {items.map((f) => (
        <details
          key={f.q}
          className="group rounded-2xl border border-border bg-card p-6 shadow-soft"
        >
          <summary className="cursor-pointer list-none text-base font-medium text-brand-indigo">
            {f.q}
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
