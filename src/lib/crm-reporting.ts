export type DateRange = "7d" | "30d" | "90d" | "all";

export const DATE_RANGES: { value: DateRange; label: string; days: number | null }[] = [
  { value: "7d", label: "Last 7 days", days: 7 },
  { value: "30d", label: "Last 30 days", days: 30 },
  { value: "90d", label: "Last 90 days", days: 90 },
  { value: "all", label: "All time", days: null },
];

export const DEFAULT_DATE_RANGE: DateRange = "30d";

/** The data API returns at most this many rows per request. */
export const LEAD_ROW_CAP = 1000;

export interface CampaignLead {
  stage: string;
  reachedDemo: boolean;
  utmSource: string | null;
  utmCampaign: string | null;
}

export interface SourceSummary {
  key: string;
  label: string;
  leads: number;
  reachedDemo: number;
}

export interface CampaignOption {
  key: string;
  label: string;
}

/** The tag as the visitor's link carried it, trimmed; null when empty. */
export function cleanUtm(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return value.trim() || null;
}

/** The lower-cased value used for grouping and filtering only, never for display. */
export function utmKey(value: unknown): string | null {
  return cleanUtm(value)?.toLowerCase() ?? null;
}

export function withinDateRange(createdAt: string, range: DateRange, nowMs: number): boolean {
  const days = DATE_RANGES.find((r) => r.value === range)?.days ?? null;
  if (days === null) return true;
  const created = Date.parse(createdAt);
  if (Number.isNaN(created)) return false;
  return created >= nowMs - days * 24 * 60 * 60 * 1000;
}

export function filterByDateRange<T extends { createdAt: string }>(
  rows: T[],
  range: DateRange,
  nowMs: number,
): T[] {
  return rows.filter((row) => withinDateRange(row.createdAt, range, nowMs));
}

/** Picks the spelling seen most often, the first one seen on a tie. */
function mostCommon(counts: Map<string, number>, fallback: string): string {
  let best = fallback;
  let bestCount = 0;
  for (const [text, count] of counts) {
    if (count > bestCount) {
      best = text;
      bestCount = count;
    }
  }
  return best;
}

export function campaignOptions(rows: Pick<CampaignLead, "utmCampaign">[]): CampaignOption[] {
  const spellings = new Map<string, Map<string, number>>();
  for (const row of rows) {
    const text = cleanUtm(row.utmCampaign);
    if (!text) continue;
    const key = text.toLowerCase();
    const counts = spellings.get(key) ?? new Map<string, number>();
    counts.set(text, (counts.get(text) ?? 0) + 1);
    spellings.set(key, counts);
  }
  return [...spellings.entries()]
    .map(([key, counts]) => ({ key, label: mostCommon(counts, key) }))
    .sort((a, b) => a.key.localeCompare(b.key));
}

export function leadReachedDemo(row: Pick<CampaignLead, "stage" | "reachedDemo">): boolean {
  return row.reachedDemo || row.stage === "demo_booked" || row.stage === "won";
}

const MAX_SOURCE_TILES = 6;

/**
 * Tiles per source: the six largest sources, then "Other" for the rest, then
 * "No source" last. Leads without a source always get their own tile and are
 * never folded into "Other".
 */
export function summariseSources(rows: CampaignLead[]): SourceSummary[] {
  const groups = new Map<string, SourceSummary & { spellings: Map<string, number> }>();
  const none: SourceSummary = { key: "no-source", label: "No source", leads: 0, reachedDemo: 0 };

  for (const row of rows) {
    const reached = leadReachedDemo(row) ? 1 : 0;
    const text = cleanUtm(row.utmSource);
    if (!text) {
      none.leads += 1;
      none.reachedDemo += reached;
      continue;
    }
    const key = `source:${text.toLowerCase()}`;
    const group = groups.get(key) ?? {
      key,
      label: text,
      leads: 0,
      reachedDemo: 0,
      spellings: new Map<string, number>(),
    };
    group.leads += 1;
    group.reachedDemo += reached;
    group.spellings.set(text, (group.spellings.get(text) ?? 0) + 1);
    groups.set(key, group);
  }

  const sorted: SourceSummary[] = [...groups.values()]
    .map(({ spellings, ...group }) => ({ ...group, label: mostCommon(spellings, group.label) }))
    .sort((a, b) => b.leads - a.leads || a.key.localeCompare(b.key));

  const tiles = sorted.slice(0, MAX_SOURCE_TILES);
  const rest = sorted.slice(MAX_SOURCE_TILES);
  if (rest.length > 0) {
    tiles.push({
      key: "other",
      label: "Other",
      leads: rest.reduce((total, group) => total + group.leads, 0),
      reachedDemo: rest.reduce((total, group) => total + group.reachedDemo, 0),
    });
  }
  if (none.leads > 0) tiles.push(none);
  return tiles;
}
