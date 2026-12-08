import { toast } from "sonner";
import { getUtm, track } from "@/lib/funnel-track";

/**
 * Calendly demo booking popup, shared by the homepage and the ad landing
 * pages. The routing form sends Brisbane, Gold Coast and Sunshine Coast
 * visitors to an in-person demo and everyone else to an online walkthrough.
 */
export const CALENDLY_URL =
  "https://calendly.com/d/dz68-qcs-9q3" +
  "?hide_gdpr_banner=1&background_color=faf9fc&text_color=100a2e&primary_color=884bc7";

type CalendlyApi = {
  initPopupWidget: (opts: { url: string }) => void;
};

function getCalendly(): CalendlyApi | undefined {
  return (window as typeof window & { Calendly?: CalendlyApi }).Calendly;
}

let calendlyLoadPromise: Promise<void> | null = null;
function loadCalendly(): Promise<void> {
  if (calendlyLoadPromise) return calendlyLoadPromise;
  calendlyLoadPromise = new Promise((resolve, reject) => {
    if (getCalendly()) {
      resolve();
      return;
    }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.id = "calendly-widget-script";
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      calendlyLoadPromise = null;
      reject(new Error("Failed to load Calendly"));
    };
    document.body.appendChild(script);
  });
  return calendlyLoadPromise;
}

/** The booking URL with this visit's UTM tags appended, so Calendly records where the booking came from. */
export function calendlyUrlWithUtm(base: string = CALENDLY_URL): string {
  const utm = getUtm();
  const extra = Object.entries(utm)
    .filter(([, v]) => !!v)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v as string)}`)
    .join("&");
  if (!extra) return base;
  return base + (base.includes("?") ? "&" : "?") + extra;
}

/**
 * Calendly posts a message to the page when a booking is confirmed. Only that
 * counts as a booked demo; opening the popup is tracked separately.
 */
let bookingListenerAdded = false;
export function subscribeToBookings() {
  const listener = (e: MessageEvent) => {
    if (e.origin !== "https://calendly.com") return;
    const data = e.data as { event?: string } | null;
    if (data?.event === "calendly.event_scheduled") track("Schedule");
  };
  window.addEventListener("message", listener);
  return () => window.removeEventListener("message", listener);
}

function listenForBookings() {
  if (bookingListenerAdded) return;
  bookingListenerAdded = true;
  subscribeToBookings();
}

export function openCalendlyPopup() {
  track("DemoFormOpened");
  listenForBookings();
  loadCalendly()
    .then(() => getCalendly()?.initPopupWidget({ url: calendlyUrlWithUtm() }))
    .catch(() => toast.error("Could not load the booking form. Please try again."));
}
