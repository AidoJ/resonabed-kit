import { describe, expect, it } from "vitest";
import {
  campaignOptions,
  cleanUtm,
  filterByDateRange,
  summariseSources,
  utmKey,
  type CampaignLead,
} from "./crm-reporting";

type DatedLead = CampaignLead & { createdAt: string };

const NOW = Date.parse("2026-12-21T00:00:00Z");
const daysAgo = (days: number) => new Date(NOW - days * 24 * 60 * 60 * 1000).toISOString();

const lead = (
  utmSource: string | null,
  stage = "new",
  options: { campaign?: string | null; reachedDemo?: boolean; age?: number } = {},
): DatedLead => ({
  utmSource,
  stage,
  utmCampaign: options.campaign ?? null,
  reachedDemo: options.reachedDemo ?? false,
  createdAt: daysAgo(options.age ?? 1),
});

describe("utm text", () => {
  it("keeps the original text for display and lower-cases only the grouping key", () => {
    expect(cleanUtm("  Facebook  ")).toBe("Facebook");
    expect(utmKey("  Facebook  ")).toBe("facebook");
    expect(cleanUtm("   ")).toBeNull();
    expect(utmKey(null)).toBeNull();
  });
});

describe("campaignOptions", () => {
  it("lists each campaign once whatever its capitals, showing the original text", () => {
    expect(
      campaignOptions([
        lead("facebook", "new", { campaign: "Spring" }),
        lead("facebook", "new", { campaign: "awareness" }),
        lead("facebook", "new", { campaign: "spring" }),
        lead("facebook", "new", { campaign: "Spring" }),
        lead("facebook"),
      ]),
    ).toEqual([
      { key: "awareness", label: "awareness" },
      { key: "spring", label: "Spring" },
    ]);
  });
});

describe("summariseSources", () => {
  it("groups sources whatever their capitals and shows the original text", () => {
    expect(
      summariseSources([lead("Facebook"), lead("facebook", "demo_booked"), lead("Facebook", "won")]),
    ).toEqual([{ key: "source:facebook", label: "Facebook", leads: 3, reachedDemo: 2 }]);
  });

  it("still counts a lead lost after its demo as having reached demo", () => {
    expect(
      summariseSources([
        lead("facebook", "lost", { reachedDemo: true }),
        lead("facebook", "lost"),
      ]),
    ).toEqual([{ key: "source:facebook", label: "facebook", leads: 2, reachedDemo: 1 }]);
  });

  it("puts a lead with no source in the No source tile", () => {
    expect(summariseSources([lead(null), lead("  "), lead("facebook")])).toEqual([
      { key: "source:facebook", label: "facebook", leads: 1, reachedDemo: 0 },
      { key: "no-source", label: "No source", leads: 2, reachedDemo: 0 },
    ]);
  });

  it("never folds No source into Other, however many sources there are", () => {
    const sources = ["alpha", "bravo", "charlie", "delta", "echo", "foxtrot", "golf", "hotel"];
    const rows = [
      ...sources.flatMap((source) => [lead(source), lead(source, source === "golf" ? "won" : "new")]),
      lead(null, "demo_booked"),
    ];
    const result = summariseSources(rows);

    expect(result).toHaveLength(8);
    expect(result[6]).toEqual({ key: "other", label: "Other", leads: 4, reachedDemo: 1 });
    expect(result[7]).toEqual({ key: "no-source", label: "No source", leads: 1, reachedDemo: 1 });
  });

  it("changes the totals with the date filter", () => {
    const rows = [
      lead("facebook", "demo_booked", { age: 2 }),
      lead("facebook", "new", { age: 20 }),
      lead("facebook", "lost", { age: 60, reachedDemo: true }),
      lead(null, "new", { age: 200 }),
    ];
    const totals = (range: "7d" | "30d" | "90d" | "all") =>
      summariseSources(filterByDateRange(rows, range, NOW));

    expect(totals("7d")).toEqual([
      { key: "source:facebook", label: "facebook", leads: 1, reachedDemo: 1 },
    ]);
    expect(totals("30d")).toEqual([
      { key: "source:facebook", label: "facebook", leads: 2, reachedDemo: 1 },
    ]);
    expect(totals("90d")).toEqual([
      { key: "source:facebook", label: "facebook", leads: 3, reachedDemo: 2 },
    ]);
    expect(totals("all")).toEqual([
      { key: "source:facebook", label: "facebook", leads: 3, reachedDemo: 2 },
      { key: "no-source", label: "No source", leads: 1, reachedDemo: 0 },
    ]);
  });
});
