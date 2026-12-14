import { lazy, Suspense, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createKitCheckoutSession, getStripePublishableKey, requestKitEftInvoice } from "@/lib/checkout.functions";
import { PromoStepDialog } from "@/components/promo-step-dialog";
import {
  PaymentMethodStepDialog,
  EftInvoiceDialog,
  type EftInvoiceResult,
  type EftContactDetails,
} from "@/components/payment-method-step-dialog";
import {
  ShippingAddressStepDialog,
  type ShippingContinuePayload,
  type EnteredShippingAddress,
} from "@/components/shipping-address-step-dialog";
import {
  BuyerTypeStepDialog,
  type BuyerTypeContinuePayload,
} from "@/components/buyer-type-step-dialog";
import { money, planTotalCents, type PackageDef } from "@/lib/packages";
import { track } from "@/lib/funnel-track";

// Stripe's checkout code is fetched only once a buyer starts a reservation.
const loadCheckoutDialog = () => import("@/components/embedded-checkout-dialog");
const EmbeddedCheckoutDialog = lazy(() =>
  loadCheckoutDialog().then((m) => ({ default: m.EmbeddedCheckoutDialog })),
);

export type BusinessPackageKey = "essentials" | "pro" | "platinum";

/** A business package card with the full reserve flow (buyer type, shipping, promo, card or bank transfer). */
export function PackageCard({
  name,
  packageKey,
  pkg,
  depositCents,
  tagline,
  description,
  features,
  highlighted,
  presentation = "standard",
}: {
  name: string;
  packageKey: BusinessPackageKey;
  /** Resolved pricing for this package (editable by super admins). */
  pkg: PackageDef;
  depositCents: number;
  tagline: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  presentation?: "standard" | "editorial";
}) {
  const startCheckout = useServerFn(createKitCheckoutSession);
  const requestInvoice = useServerFn(requestKitEftInvoice);
  const getStripeKey = useServerFn(getStripePublishableKey);
  const [checkoutWanted, setCheckoutWanted] = useState(false);
  const [loading, setLoading] = useState<null | "full" | "installments">(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [shippingOpen, setShippingOpen] = useState(false);
  const [pendingPlan, setPendingPlan] = useState<"full" | "installments" | null>(null);
  const [shippingChoice, setShippingChoice] = useState<ShippingContinuePayload | null>(null);
  const [promoOpen, setPromoOpen] = useState(false);
  const [payMethodOpen, setPayMethodOpen] = useState(false);
  const [promoChoice, setPromoChoice] = useState("");
  const [eftSubmitting, setEftSubmitting] = useState(false);
  const [eftResult, setEftResult] = useState<EftInvoiceResult | null>(null);
  const [checkoutNote, setCheckoutNote] = useState<string | null>(null);
  const [buyerOpen, setBuyerOpen] = useState(false);
  const [buyer, setBuyer] = useState<BuyerTypeContinuePayload | null>(null);

  const pkgDef = pkg;
  const price = money(pkgDef.listCents);
  const deposit = money(depositCents);
  const planTotal = money(planTotalCents(pkgDef, depositCents));
  const packagePriceCents = pkgDef.listCents;

  const runCheckout = async (
    which: "full" | "installments",
    promoCode: string,
    ship: ShippingContinuePayload,
    who: BuyerTypeContinuePayload | null,
  ) => {
    setLoading(which);
    try {
      const address: EnteredShippingAddress | undefined = ship.pickup ? undefined : ship.address;
      const {
        clientSecret: cs,
        appliedPromo,
        shipping,
      } = await startCheckout({
        data: {
          package: packageKey,
          origin: window.location.origin,
          promoCode,
          pickup: ship.pickup,
          shippingAddress: address,
          buyerType: who?.buyerType ?? "personal",
          business: who && who.buyerType === "business" ? who.business : undefined,
        },
      });
      const shippingBlurb = shipping
        ? shipping.amount === 0
          ? `Pickup, no shipping charge.`
          : `Shipping to ${shipping.label}: $${(shipping.amount / 100).toFixed(2)} AUD${shipping.gstInclusive ? " (incl. GST)" : " (GST-free export)"}, locked in and charged with your balance, not today.`
        : null;
      const promoBlurb = appliedPromo
        ? `${appliedPromo.code} applied${appliedPromo.percentOff !== null ? `, ${appliedPromo.percentOff}% off` : ""}, saving $${(appliedPromo.amountDiscounted / 100).toFixed(2)} AUD.`
        : null;
      const combined = [promoBlurb, shippingBlurb].filter(Boolean).join(" ");
      setCheckoutNote(combined || null);
      setClientSecret(cs);
    } catch (err) {
      console.error(err);
      toast.error(
        err instanceof Error
          ? err.message
          : "Couldn't start checkout. Please try again or contact us.",
      );
    } finally {
      setLoading(null);
    }
  };

  const handleOrder = (which: "full" | "installments") => {
    setCheckoutWanted(true);
    void loadCheckoutDialog().then((m) => m.warmStripe(getStripeKey)).catch(() => {});
    track("InitiateCheckout", {
      content_name: name,
      content_ids: [packageKey],
      value: pkgDef.listCents / 100,
      currency: "AUD",
    });
    setPendingPlan(which);
    setShippingChoice(null);
    setBuyer(null);
    setBuyerOpen(true);
  };

  const handleBuyerContinue = (payload: BuyerTypeContinuePayload) => {
    setBuyer(payload);
    setBuyerOpen(false);
    setShippingOpen(true);
  };

  const handleShippingContinue = (payload: ShippingContinuePayload) => {
    setShippingChoice(payload);
    setShippingOpen(false);
    if (pendingPlan === "full") {
      setPromoOpen(true);
    } else if (pendingPlan === "installments") {
      void runCheckout("installments", "", payload, buyer);
    }
  };

  const handleEftRequest = async (contact: EftContactDetails) => {
    if (!shippingChoice) return;
    setEftSubmitting(true);
    try {
      const result = await requestInvoice({
        data: {
          package: packageKey,
          promoCode: promoChoice,
          customerEmail: contact.email,
          customerPhone: contact.phone,
          pickup: shippingChoice.pickup,
          shippingAddress: shippingChoice.pickup ? undefined : shippingChoice.address,
          customerName: shippingChoice.pickup ? undefined : shippingChoice.address.name,
          buyerType: buyer?.buyerType ?? "personal",
          business: buyer && buyer.buyerType === "business" ? buyer.business : undefined,
        },
      });
      setPayMethodOpen(false);
      setEftResult(result);
    } catch (err) {
      console.error(err);
      toast.error(
        err instanceof Error ? err.message : "Couldn't raise your invoice. Please contact us.",
      );
    } finally {
      setEftSubmitting(false);
    }
  };

  return (
    <div
      className={presentation === "editorial" ? "start-package" + (highlighted ? " start-package-featured" : "") :
        "relative overflow-hidden rounded-3xl border p-9 md:p-10 " +
        (highlighted
          ? "border-transparent bg-brand-ink text-white shadow-lift"
          : "border-border bg-card text-foreground shadow-soft")
      }
    >
      {presentation === "editorial" ? (
        <div className="start-package-content">
          <h3>{name}</h3>
          <p className="start-package-price">{price}</p>
          <p className="start-package-description">{description}</p>
          <Button className={highlighted ? "start-button" : "start-button start-button-outline"} onClick={() => handleOrder("full")} disabled={loading !== null}>
            {loading ? "Preparing checkout…" : `Reserve with ${deposit}`}
          </Button>
        </div>
      ) : <>
      {highlighted ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(70% 60% at 100% 0%, color-mix(in oklab, var(--brand-violet) 55%, transparent), transparent 65%)",
          }}
        />
      ) : null}
      <div className="relative">
        <div className="flex items-center justify-between">
          <h3
            className={
              "text-2xl font-medium tracking-tight " +
              (highlighted ? "text-white" : "text-brand-indigo")
            }
          >
            {name}
          </h3>
          {highlighted ? (
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white">
              Recommended
            </span>
          ) : null}
        </div>
        <p
          className={"mt-2 text-sm " + (highlighted ? "text-white/80" : "text-brand-violet-strong")}
        >
          {tagline}
        </p>
        <div className="mt-6 flex items-baseline gap-2">
          <span
            className={
              "text-4xl font-light tracking-tight md:text-5xl " +
              (highlighted ? "text-white" : "text-brand-indigo")
            }
          >
            {price}
          </span>
          <span className={"text-sm " + (highlighted ? "text-white/60" : "text-muted-foreground")}>
            AUD · incl. GST
          </span>
        </div>
        <p
          className={
            "mt-5 text-sm leading-relaxed " +
            (highlighted ? "text-white/75" : "text-muted-foreground")
          }
        >
          {description}
        </p>
        <ul className="mt-7 space-y-3">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm">
              <CheckCircle2
                className={
                  "mt-0.5 h-4 w-4 shrink-0 " +
                  (highlighted ? "text-white" : "text-brand-violet-strong")
                }
              />
              <span className={highlighted ? "text-white/90" : "text-foreground/90"}>
                {f.toLowerCase().includes("marketing flyers") ? (
                  <Link
                    to="/flyer"
                    className={
                      "underline underline-offset-4 " +
                      (highlighted ? "hover:text-white" : "hover:text-brand-indigo")
                    }
                  >
                    {f}
                  </Link>
                ) : (
                  f
                )}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-9 space-y-3">
          <Button
            onClick={() => handleOrder("full")}
            disabled={loading !== null}
            className={
              "h-11 w-full rounded-full text-[14px] font-medium " +
              (highlighted
                ? "bg-white text-brand-ink hover:bg-white/90"
                : "bg-brand-indigo text-white hover:bg-brand-indigo/90")
            }
          >
            {loading ? "Preparing checkout…" : `Secure your order, ${deposit} deposit`}
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>

          <details
            className={
              "rounded-2xl border px-4 py-3 text-[12px] leading-relaxed " +
              (highlighted
                ? "border-white/20 bg-white/5 text-white/80"
                : "border-border bg-brand-tint/50 text-foreground/80")
            }
          >
            <summary className="cursor-pointer font-medium">Payment plans &amp; delivery</summary>
            <p className="mt-1">
              <span className="font-medium">Pay in full,</span> {money(pkgDef.balanceCents)} once,
              so the kit costs {money(pkgDef.listCents)} incl. GST.
            </p>
            <p className="mt-1">
              <span className="font-medium">Or pay over time,</span>{" "}
              {money(pkgDef.plan.depositBalanceCents)} now and {pkgDef.plan.months} monthly payments
              of {money(pkgDef.plan.monthlyCents)}, a plan total of {planTotal} incl. GST (
              {money(Math.max(0, pkgDef.planListCents - pkgDef.listCents))} more than paying in
              full).
            </p>
            <p className="mt-1">Your shipping quote is added to that balance payment.</p>
          </details>

          <p
            className={
              "text-center text-[11px] leading-relaxed " +
              (highlighted ? "text-white/55" : "text-muted-foreground")
            }
          >
            Today you pay the {deposit} deposit only, which holds your order for 30 days and is
            refundable if you do not go ahead. Shipping is quoted upfront and charged with your
            balance. Nothing ships until the balance clears. Promo codes apply to the balance.
            Secure checkout by Stripe.
          </p>
        </div>
      </div>

      </>}
      {checkoutWanted || clientSecret ? (
        <Suspense fallback={null}>
          <EmbeddedCheckoutDialog
            clientSecret={clientSecret}
            onClose={() => {
              setClientSecret(null);
              setCheckoutNote(null);
            }}
            subtitle={checkoutNote}
            title={`${name}, order deposit`}
          />
        </Suspense>
      ) : null}
      <BuyerTypeStepDialog
        open={buyerOpen}
        onOpenChange={setBuyerOpen}
        packageName={name}
        onContinue={handleBuyerContinue}
      />

      <ShippingAddressStepDialog
        open={shippingOpen}
        packagePriceCents={packagePriceCents}
        packageKey={packageKey}
        shippingScope={pkgDef.shippingScope}
        depositCents={depositCents}
        pkg={pkgDef}
        onCancel={() => {
          setShippingOpen(false);
          setPendingPlan(null);
        }}
        onContinue={handleShippingContinue}
      />
      <PromoStepDialog
        open={promoOpen}
        packageKey={promoOpen ? packageKey : null}
        packagePrice={price}
        onCancel={() => setPromoOpen(false)}
        onContinue={(code) => {
          setPromoOpen(false);
          setPromoChoice(code);
          setPayMethodOpen(true);
        }}
      />
      <PaymentMethodStepDialog
        open={payMethodOpen}
        price={price}
        submitting={eftSubmitting}
        onCancel={() => setPayMethodOpen(false)}
        onCard={() => {
          setPayMethodOpen(false);
          if (shippingChoice) void runCheckout("full", promoChoice, shippingChoice, buyer);
        }}
        onEft={(contact) => void handleEftRequest(contact)}
      />
      <EftInvoiceDialog result={eftResult} onClose={() => setEftResult(null)} />
    </div>
  );
}
