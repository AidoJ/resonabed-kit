import { describe, expect, it } from "vitest";
import { isClearableItem, NON_CLEARABLE_ITEMS, SCREENING_CHECKLIST } from "./screening-checklist";

describe("screening checklist", () => {
  it("screens for a severe mental health condition, clearable by a doctor's letter", () => {
    expect(SCREENING_CHECKLIST.map((i) => i.key)).toContain("severe_mental_health");
    expect(isClearableItem("severe_mental_health")).toBe(true);
  });

  it("never lets a letter clear pregnancy", () => {
    expect(NON_CLEARABLE_ITEMS).toEqual(["pregnancy"]);
  });
});
