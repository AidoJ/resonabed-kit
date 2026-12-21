import type { LeadRow } from "./crm.functions";

export type CampaignLead = Pick<LeadRow, "stage" | "reachedDemo" | "utmSource" | "utmCampaign">;

export interface SourceSummary {
  key: string;
  label: string;
  leads: number;
  reachedDemo: number;
}

export function normaliseUtm(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalised = value.trim().toLowerCase();
  return normalised || null;
}

export function campaignOptions(rows: CampaignLead[]): string[] {
  const campaigns = new Set<string>();
  for (const row of rows) {
    const campaign = normaliseUtm(row.utmCampaign);
    if (campaign) campaigns.add(campaign);
  }
  return [...campaigns].sort((a, b) => a.localeCompare(b));
}

export function summariseSources(rows: CampaignLead[]): SourceSummary[] {
  const groups = new Map<string, SourceSummary>();

  for (const row of rows) {
    const source = normaliseUtm(row.utmSource);
    const key = source ? `source:${source}` : "no-source";
    const group = groups.get(key) ?? {
      key,
      label: source ?? "No source",
      leads: 0,
      reachedDemo: 0,
    };
    group.leads += 1;
    if (row.reachedDemo || row.stage === "demo_booked" || row.stage === "won") group.reachedDemo += 1;
    groups.set(key, group);
  }

  const sorted = [...groups.values()].sort(
    (a, b) => b.leads - a.leads || a.label.localeCompare(b.label),
  );
  if (sorted.length <= 6) return sorted;

  const rest = sorted.slice(6);
  const other: SourceSummary = {
    key: "other",
    label: "Other",
    leads: rest.reduce((total, group) => total + group.leads, 0),
    reachedDemo: rest.reduce((total, group) => total + group.reachedDemo, 0),
  };
  return [...sorted.slice(0, 6), other];
}
