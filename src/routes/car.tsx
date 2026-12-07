import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * Short link printed as the QR code on the car wrap. It sends therapists to
 * the practitioner landing page, tagged so car visits can be counted. Keep
 * this route: the printed QR code can't be changed.
 */
export const Route = createFileRoute("/car")({
  staticData: { sitemap: false },
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  beforeLoad: () => {
    throw redirect({
      to: "/start",
      search: { utm_source: "car", utm_medium: "qr", utm_campaign: "car_wrap" },
    });
  },
});
