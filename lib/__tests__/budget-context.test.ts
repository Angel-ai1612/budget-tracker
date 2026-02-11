import { describe, it, expect } from "vitest";
import { MLPredictor } from "../ml-prediction";
import { Expense } from "../types";

describe("MLPredictor", () => {
  // Helper function to create test expenses
  const createExpense = (
    amount: number,
    daysAgo: number,
    category: string = "Food"
  ): Expense => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return {
      id: `expense-${Date.now()}-${Math.random()}`,
      amount,
      category,
      date,
      timestamp: date.getTime(),
    };
  };

  describe("calculateDailyAverage", () => {
    it("should return 0 for empty expenses", () => {
      expect(MLPredictor.calculateDailyAverage([])).toBe(0);
    });

    it("should calculate daily average correctly", () => {
      const expenses = [
        createExpense(100, 3), // 3 days ago
        createExpense(50, 3), // same day
        createExpense(75, 2), // 2 days ago
      ];
      const average = MLPredictor.calculateDailyAverage(expenses);
      // Total: 225, Days: 2 (3 days ago and 2 days ago)
      expect(average).toBe(112.5);
    });

    it("should handle single day expenses", () => {
      const expenses = [createExpense(100, 0), createExpense(50, 0)];
      const average = MLPredictor.calculateDailyAverage(expenses);
      // Total: 150, Days: 1
      expect(average).toBe(150);
    });
  });

  describe("predictEndOfMonthSpending", () => {
    it("should predict correctly with no expenses", () => {
      const prediction = MLPredictor.predictEndOfMonthSpending([], 1000);
      expect(prediction.predictedEndOfMonth).toBe(0);
      expect(prediction.overspendingRisk).toBe(0);
    });

    it("should detect high overspending risk", () => {
      const expenses = [
        createExpense(500, 5),
        createExpense(500, 4),
        createExpense(500, 3),
        createExpense(500, 2),
        createExpense(500, 1),
      ];
      const prediction = MLPredictor.predictEndOfMonthSpending(expenses, 1000);
      expect(prediction.overspendingRisk).toBeGreaterThan(0.5);
      expect(prediction.suggestion).toContain("⚠️");
    });

    it("should detect low overspending risk", () => {
      const expenses = [
        createExpense(50, 5),
        createExpense(50, 4),
        createExpense(50, 3),
      ];
      const prediction = MLPredictor.predictEndOfMonthSpending(expenses, 2000);
      expect(prediction.overspendingRisk).toBeLessThan(0.2);
      expect(prediction.suggestion).toContain("✓");
    });

    it("should have positive daysRemaining", () => {
      const expenses = [createExpense(100, 5)];
      const prediction = MLPredictor.predictEndOfMonthSpending(expenses, 1000);
      expect(prediction.daysRemaining).toBeGreaterThan(0);
    });
  });

  describe("analyzeSpendingByCategory", () => {
    it("should return empty object for no expenses", () => {
      const result = MLPredictor.analyzeSpendingByCategory([]);
      expect(result).toEqual({});
    });

    it("should aggregate spending by category", () => {
      const expenses = [
        createExpense(100, 5, "Food"),
        createExpense(50, 4, "Food"),
        createExpense(200, 3, "Shopping"),
        createExpense(75, 2, "Subscription"),
      ];
      const result = MLPredictor.analyzeSpendingByCategory(expenses);
      expect(result.Food).toBe(150);
      expect(result.Shopping).toBe(200);
      expect(result.Subscription).toBe(75);
    });
  });

  describe("calculateSpendingVelocity", () => {
    it("should return 0 for less than 2 expenses", () => {
      expect(MLPredictor.calculateSpendingVelocity([])).toBe(0);
      expect(MLPredictor.calculateSpendingVelocity([createExpense(100, 5)])).toBe(0);
    });

    it("should detect increasing spending", () => {
      const expenses = [
        createExpense(50, 10),
        createExpense(50, 9),
        createExpense(100, 5),
        createExpense(100, 4),
      ];
      const velocity = MLPredictor.calculateSpendingVelocity(expenses);
      expect(velocity).toBeGreaterThan(0);
    });

    it("should detect decreasing spending", () => {
      const expenses = [
        createExpense(200, 10),
        createExpense(200, 9),
        createExpense(50, 5),
        createExpense(50, 4),
      ];
      const velocity = MLPredictor.calculateSpendingVelocity(expenses);
      expect(velocity).toBeLessThan(0);
    });
  });

  describe("getBudgetAdjustmentRecommendation", () => {
    it("should recommend increasing budget for high risk", () => {
      const recommendation = MLPredictor.getBudgetAdjustmentRecommendation(
        1000,
        1500,
        0.8
      );
      expect(recommendation).toContain("increasing budget");
    });

    it("should recommend decreasing budget for low risk", () => {
      const recommendation = MLPredictor.getBudgetAdjustmentRecommendation(
        1000,
        500,
        0.05
      );
      expect(recommendation).toContain("reduce");
    });

    it("should recommend maintaining budget for medium risk", () => {
      const recommendation = MLPredictor.getBudgetAdjustmentRecommendation(
        1000,
        900,
        0.3
      );
      expect(recommendation).toContain("well-aligned");
    });
  });
});
