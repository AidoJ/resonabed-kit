import { describe, expect, it } from "vitest";
import {
  campaignOptions,
  normaliseUtm,
  summariseSources,
  type CampaignLead,
} from "./crm-reporting";

const lead = (
  utmSource: string | null,
  stage: CampaignLead["stage"] = "new",
  utmCampaign: string | null = null,
  reachedDemo = stage === "demo_booked" || stage === "won",
): CampaignLead => ({ utmSource, stage, utmCampaign, reachedDemo });

describe("normaliseUtm", () => {
  it("trims, lower-cases and turns empty values into null", () => {
    expect(normaliseUtm("  Facebook  ")).toBe("facebook");
    expect(normaliseUtm("   ")).toBeNull();
    expect(normaliseUtm(null)).toBeNull();
  });
});

describe("campaignOptions", () => {
  it("returns unique campaign values in alphabetical order", () => {
    expect(
      campaignOptions([
        lead("facebook", "new", "spring"),
        lead("facebook", "new", "awareness"),
        lead("facebook", "new", "spring"),
        lead("facebook"),
      ]),
    ).toEqual(["awareness", "spring"]);
  });
});

describe("summariseSources", () => {
  it("counts leads and demos by source, keeping missing source visible", () => {
    const result = summariseSources([
      lead("facebook", "new"),
      lead("facebook", "demo_booked"),
      lead("facebook", "won"),
      lead("instagram", "lost"),
      lead(null),
    ]);

    expect(result).toEqual([
      { key: "source:facebook", label: "facebook", leads: 3, reachedDemo: 2 },
      { key: "source:instagram", label: "instagram", leads: 1, reachedDemo: 0 },
      { key: "no-source", label: "No source", leads: 1, reachedDemo: 0 },
    ]);
  });

  it("keeps a later Lost lead in the demo count when its history reached demo", () => {
    expect(summariseSources([lead("facebook", "lost", null, true)])).toEqual([
      { key: "source:facebook", label: "facebook", leads: 1, reachedDemo: 1 },
    ]);
  });

  it("keeps the top six sources and groups the remainder as Other", () => {
    const rows = ["alpha", "bravo", "charlie", "delta", "echo", "foxtrot", "golf", "hotel"].map(
      (source) => lead(source, source === "golf" ? "won" : "new"),
    );
    const result = summariseSources(rows);

    expect(result).toHaveLength(7);
    expect(result[6]).toEqual({ key: "other", label: "Other", leads: 2, reachedDemo: 1 });
  });
});
