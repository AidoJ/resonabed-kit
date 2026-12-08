/**
 * Funnel tracking. Every call is a safe no-op until a Meta Pixel ID is set
 * (VITE_META_PIXEL_ID); then events go to the pixel loaded by <MetaPixel />.
 * UTM tags from the landing URL are kept for the visit so bookings and
 * checkouts can be traced back to the ad, flyer or car QR code.
 */

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;
export type UtmKey = (typeof UTM_KEYS)[number];
export type Utm = Partial<Record<UtmKey, string>>;

const UTM_STORAGE_KEY = "resonabed_utm";

/** Meta standard events we use; anything else is sent as a custom event. */
const STANDARD_EVENTS = new Set([
  "PageView",
  "ViewContent",
  "Lead",
  "Schedule",
  "InitiateCheckout",
  "AddPaymentInfo",
  "Purchase",
  "Contact",
]);

type Fbq = ((...args: unknown[]) => void) & { loaded?: boolean };

function fbq(): Fbq | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as typeof window & { fbq?: Fbq }).fbq;
}

export function metaPixelId(): string {
  const id = (import.meta.env.VITE_META_PIXEL_ID as string | undefined) ?? "";
  return /^\d{6,20}$/.test(id.trim()) ? id.trim() : "";
}

/** Pure: pick UTM tags out of a query string. */
export function parseUtm(search: string): Utm {
  const params = new URLSearchParams(search);
  const out: Utm = {};
  for (const key of UTM_KEYS) {
    const v = params.get(key);
    if (v) out[key] = v.slice(0, 200);
  }
  return out;
}

/** Route search validator for landing pages: keeps only UTM tags. */
export function validateUtmSearch(search: Record<string, unknown>): Utm {
  const out: Utm = {};
  for (const key of UTM_KEYS) {
    const v = search[key];
    if (typeof v === "string" && v) out[key] = v.slice(0, 200);
  }
  return out;
}

/** Store this visit's UTM tags (first landing wins within the browser session). */
export function captureUtm(
  search: string = typeof window !== "undefined" ? window.location.search : "",
) {
  if (typeof window === "undefined") return;
  const utm = parseUtm(search);
  if (Object.keys(utm).length === 0) return;
  try {
    if (!window.sessionStorage.getItem(UTM_STORAGE_KEY)) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
    }
  } catch {
    // Storage can be blocked (private mode); tracking is best-effort.
  }
}

export function getUtm(): Utm {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Utm;
  } catch {
    // ignore
  }
  return parseUtm(window.location.search);
}

/** Send one funnel event. Never throws, never blocks the page. */
export function track(event: string, params: Record<string, unknown> = {}) {
  try {
    const f = fbq();
    if (!f) return;
    const payload = { ...params, ...getUtm() };
    if (STANDARD_EVENTS.has(event)) f("track", event, payload);
    else f("trackCustom", event, payload);
  } catch {
    // Tracking must never break the page.
  }
}

/**
 * Pages the pixel may load on (an allow-list): Resonabed's own public marketing
 * pages only. The app, clinic pages (their clients are not ours to track) and
 * private order or offer links (their URLs carry tokens) are never tracked.
 */
const TRACKED_PATHS = new Set([
  "/",
  "/start",
  "/at-home",
  "/book-a-demo",
  "/vibroacoustic-sound-bed",
  "/vibroacoustic-therapy-bed",
  "/research",
  "/practitioners",
  "/demo",
  "/flyer",
]);

export function isTrackedPath(path: string) {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return TRACKED_PATHS.has(clean);
}
