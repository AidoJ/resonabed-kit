import { describe, expect, it } from "vitest";
import { adjustEarningsValue, earningsResult, PRICE_LIMITS, SESSION_LIMITS } from "./practitioner-earnings";
describe("practitioner earnings calculator", () => {
  it("starts at 10 sessions at $80 and returns $800 and about 2 weeks", () => {
    expect(SESSION_LIMITS.initial).toBe(10);
    expect(PRICE_LIMITS.initial).toBe(80);
    expect(earningsResult(10, 80)).toEqual({ weekly: 800, weeks: "about 2 weeks" });
  });
  it("limits sessions to 1–40 in steps of 1", () => {
    expect(adjustEarningsValue(1, -1, SESSION_LIMITS)).toBe(1);
    expect(adjustEarningsValue(40, 1, SESSION_LIMITS)).toBe(40);
    expect(adjustEarningsValue(10, 1, SESSION_LIMITS)).toBe(11);
  });
  it("limits price to $30–$250 in steps of $5", () => {
    expect(adjustEarningsValue(30, -1, PRICE_LIMITS)).toBe(30);
    expect(adjustEarningsValue(250, 1, PRICE_LIMITS)).toBe(250);
    expect(adjustEarningsValue(80, 1, PRICE_LIMITS)).toBe(85);
  });
  it("uses the $1599 Pro price and the specified rounding boundaries", () => {
    expect(earningsResult(20, 80).weeks).toBe("under a week");
    expect(earningsResult(15, 80).weeks).toBe("about a week");
    expect(earningsResult(1, 30).weeks).toBe("about 53 weeks");
  });
});