import { describe, expect, it } from "vitest";
import { isTrackedPath, metaPixelId, parseUtm, track, validateUtmSearch } from "./funnel-track";
import { FAQ_ITEMS, faqByQuestion } from "./site-faq";

describe("UTM handling", () => {
  it("keeps only UTM tags from a query string", () => {
    expect(parseUtm("?utm_source=car&utm_medium=qr&session_id=cs_123&x=1")).toEqual({
      utm_source: "car",
      utm_medium: "qr",
    });
  });

  it("validates landing page search params to UTM tags only", () => {
    expect(
      validateUtmSearch({ utm_campaign: "spring", token: "secret", utm_term: 5, utm_content: "" }),
    ).toEqual({ utm_campaign: "spring" });
  });

  it("caps long values", () => {
    expect(parseUtm(`?utm_source=${"a".repeat(500)}`).utm_source).toHaveLength(200);
  });
});

describe("Meta Pixel page allow-list", () => {
  it("tracks the public marketing pages, including the ad landing pages", () => {
    for (const p of [
      "/",
      "/start",
      "/start/",
      "/at-home",
      "/research",
      "/vibroacoustic-sound-bed",
    ]) {
      expect(isTrackedPath(p)).toBe(true);
    }
  });

  it("never tracks the app, clinic pages or private order and offer links", () => {
    for (const p of [
      "/dashboard",
      "/admin/invoices",
      "/sessions/abc/play",
      "/home",
      "/home/help",
      "/o/some-clinic",
      "/order/balance/tok_123",
      "/order/success",
      "/offer/tok_456",
      "/auth",
      "/car",
    ]) {
      expect(isTrackedPath(p)).toBe(false);
    }
  });
});

describe("tracking without a pixel", () => {
  it("has no pixel ID unless one is configured", () => {
    expect(metaPixelId()).toBe("");
  });

  it("is a safe no-op when no pixel is loaded", () => {
    expect(() => track("InitiateCheckout", { value: 1 })).not.toThrow();
  });
});

describe("landing page FAQs", () => {
  it("pull wording from the homepage FAQ so they never drift", () => {
    const [item] = faqByQuestion(["How long does setup take?"]);
    expect(FAQ_ITEMS).toContain(item);
  });

  it("fail loudly if a question is renamed", () => {
    expect(() => faqByQuestion(["A question that does not exist"])).toThrow();
  });
});
