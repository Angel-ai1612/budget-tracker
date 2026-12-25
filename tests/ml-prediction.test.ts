import { afterEach, describe, expect, it, vi } from "vitest";
import { MLPredictor } from "../lib/ml-prediction";
import type { Expense } from "../lib/types";

function expense(id: string, amount: number, date: string, category = "Food"): Expense {
  const value = new Date(date);
  return { id, amount, category, date: value, timestamp: value.getTime() };
}

afterEach(() => vi.useRealTimers());

describe("spending calculations", () => {
  it("returns zero for an empty history", () => {
    expect(MLPredictor.calculateDailyAverage([])).toBe(0);
    expect(MLPredictor.calculateSpendingVelocity([])).toBe(0);
  });

  it("groups different timezone offsets by the same UTC date", () => {
    const rows = [expense("a", 10, "2026-01-01T23:30:00-02:00"), expense("b", 30, "2026-01-02T02:00:00Z")];
    expect(MLPredictor.calculateDailyAverage(rows)).toBe(40);
  });

  it("averages recorded spending dates rather than filling gaps", () => {
    const rows = [expense("a", 10, "2026-01-01T12:00:00Z"), expense("b", 20, "2026-01-01T14:00:00Z"), expense("c", 30, "2026-01-10T12:00:00Z")];
    expect(MLPredictor.calculateDailyAverage(rows)).toBe(30);
  });

  it("sorts chronologically for velocity without changing the caller's order", () => {
    const rows = [expense("later", 30, "2026-01-02T12:00:00Z"), expense("earlier", 10, "2026-01-01T12:00:00Z")];
    expect(MLPredictor.calculateSpendingVelocity(rows)).toBe(200);
    expect(rows.map(row => row.id)).toEqual(["later", "earlier"]);
  });

  it("does not extrapolate beyond the last day of February", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 1, 28, 12));
    const result = MLPredictor.predictEndOfMonthSpending([expense("a", 40, "2026-02-28T10:00:00Z")], 100);
    expect(result.daysRemaining).toBe(0);
    expect(result.predictedEndOfMonth).toBe(40);
    expect(result.overspendingRisk).toBe(0);
  });

  it("caps the overspending risk at one", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 1, 12));
    const result = MLPredictor.predictEndOfMonthSpending([expense("a", 100, "2026-01-01T10:00:00Z")], 10);
    expect(result.overspendingRisk).toBe(1);
    expect(Number.isFinite(result.predictedEndOfMonth)).toBe(true);
  });
});
