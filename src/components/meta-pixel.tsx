import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { captureUtm, isTrackedPath, metaPixelId, track } from "@/lib/funnel-track";

/**
 * Loads the Meta Pixel when VITE_META_PIXEL_ID is set, and sends a PageView on
 * every page change. With no ID set it renders nothing and loads nothing.
 * Only Resonabed's own public marketing pages are tracked (an allow-list): the
 * app, clinic pages (their clients are not ours to track) and private order
 * or offer links (their URLs carry tokens) never load the pixel.
 */
function loadPixel(id: string) {
  const w = window as typeof window & { fbq?: unknown; _fbq?: unknown };
  if (w.fbq) return;
  // Meta's standard base code, written out so no inline script is needed.
  const queue: unknown[][] = [];
  const fbq = function (...args: unknown[]) {
    const self = fbq as unknown as { callMethod?: (...a: unknown[]) => void };
    if (self.callMethod) self.callMethod(...args);
    else queue.push(args);
  } as unknown as Record<string, unknown> & ((...a: unknown[]) => void);
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = queue;
  // We send PageViews ourselves, only on allowed pages; stop the pixel from
  // auto-tracking in-app navigation (which could reach token URLs).
  fbq.disablePushState = true;
  w.fbq = fbq;
  if (!w._fbq) w._fbq = fbq;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  fbq("set", "autoConfig", false, id);
  fbq("init", id);
}

export function MetaPixel() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    captureUtm();
  }, []);

  useEffect(() => {
    const id = metaPixelId();
    if (!id || !isTrackedPath(pathname)) return;
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    loadPixel(id);
    track("PageView");
  }, [pathname]);

  return null;
}
