export const SESSION_LIMITS = { min: 1, max: 40, step: 1, initial: 10 };
export const PRICE_LIMITS = { min: 30, max: 250, step: 5, initial: 80 };
export function adjustEarningsValue(value: number, direction: -1 | 1, limits: { min: number; max: number; step: number }) {
  return Math.min(limits.max, Math.max(limits.min, value + direction * limits.step));
}
export function earningsResult(sessions: number, price: number) {
  const weekly = sessions * price;
  const w = 1599 / weekly;
  return { weekly, weeks: w < 1 ? "under a week" : w < 1.5 ? "about a week" : `about ${Math.round(w)} weeks` };
}