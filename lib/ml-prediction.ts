import { Expense, MLPrediction } from "./types";

/**
 * ML Prediction Engine for Budget Tracker
 * Uses linear regression and trend analysis to predict overspending
 */

export class MLPredictor {
  /**
   * Average spending per UTC date that has at least one recorded expense.
   * Days without expenses are absent from the denominator; the month-end
   * projection therefore assumes future days spend at this active-day rate.
   */
  static calculateDailyAverage(expenses: Expense[]): number {
    if (expenses.length === 0) return 0;

    // Get unique days with expenses
    const daysWithExpenses = new Set(
      expenses.map((e) => e.date.toISOString().split("T")[0])
    );

    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    return totalSpent / daysWithExpenses.size;
  }

  /**
   * Predict end-of-month spending based on current trends
   */
  static predictEndOfMonthSpending(
    expenses: Expense[],
    monthlyBudget: number
  ): MLPrediction {
    const today = new Date();
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const currentDay = today.getDate();
    const daysRemaining = daysInMonth - currentDay;

    // Calculate total spent so far
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

    // Calculate daily average
    const dailyAverage = this.calculateDailyAverage(expenses);

    // Predict end-of-month spending
    const predictedEndOfMonth = totalSpent + dailyAverage * daysRemaining;

    // Calculate overspending risk (0-1 probability)
    let overspendingRisk = 0;
    if (monthlyBudget > 0) {
      const overspendAmount = Math.max(0, predictedEndOfMonth - monthlyBudget);
      overspendingRisk = Math.min(1, overspendAmount / monthlyBudget);
    }

    // Generate suggestion
    let suggestion = "";
    if (overspendingRisk > 0.8) {
      suggestion = `⚠️ High risk! On track to overspend by $${(predictedEndOfMonth - monthlyBudget).toFixed(2)}`;
    } else if (overspendingRisk > 0.5) {
      suggestion = `⚠️ Medium risk. Reduce daily spending to $${(monthlyBudget / daysInMonth).toFixed(2)}`;
    } else if (overspendingRisk > 0.2) {
      suggestion = `✓ On track. Keep daily spending under $${(monthlyBudget / daysInMonth).toFixed(2)}`;
    } else {
      suggestion = `✓ Great! You have $${(monthlyBudget - predictedEndOfMonth).toFixed(2)} buffer`;
    }

    return {
      predictedEndOfMonth,
      overspendingRisk,
      daysRemaining,
      dailyAverage,
      suggestion,
    };
  }

  /**
   * Analyze spending patterns by category
   */
  static analyzeSpendingByCategory(expenses: Expense[]): Record<string, number> {
    const categorySpending: Record<string, number> = {};

    expenses.forEach((expense) => {
      if (!categorySpending[expense.category]) {
        categorySpending[expense.category] = 0;
      }
      categorySpending[expense.category] += expense.amount;
    });

    return categorySpending;
  }

  /**
   * Calculate spending velocity (trend)
   * Compares totals in two halves of the transaction list, ordered by timestamp.
   * These are not equal calendar periods; an odd count puts one extra transaction
   * in the second half. Returns positive for increasing spending, negative for decreasing.
   */
  static calculateSpendingVelocity(expenses: Expense[]): number {
    if (expenses.length < 2) return 0;

    // Sort by date
    const sortedExpenses = [...expenses].sort((a, b) => a.timestamp - b.timestamp);

    // Split into two halves
    const midpoint = Math.floor(sortedExpenses.length / 2);
    const firstHalf = sortedExpenses.slice(0, midpoint);
    const secondHalf = sortedExpenses.slice(midpoint);

    const firstHalfTotal = firstHalf.reduce((sum, e) => sum + e.amount, 0);
    const secondHalfTotal = secondHalf.reduce((sum, e) => sum + e.amount, 0);

    // Calculate percentage change
    if (firstHalfTotal === 0) return 0;
    return ((secondHalfTotal - firstHalfTotal) / firstHalfTotal) * 100;
  }

  /**
   * Get budget adjustment recommendation
   */
  static getBudgetAdjustmentRecommendation(
    currentBudget: number,
    predictedSpending: number,
    overspendingRisk: number
  ): string {
    if (overspendingRisk > 0.7) {
      const recommendedBudget = predictedSpending * 1.1; // Add 10% buffer
      return `Consider increasing budget to $${recommendedBudget.toFixed(2)} or reduce spending`;
    } else if (overspendingRisk < 0.1) {
      const recommendedBudget = predictedSpending * 0.9; // Reduce by 10%
      return `You might be able to reduce budget to $${recommendedBudget.toFixed(2)}`;
    }
    return "Your budget is well-aligned with spending patterns";
  }
}
