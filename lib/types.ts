/**
 * Shared types and interfaces for Budget Tracker app
 */

export type CategoryName = "Food" | "Shopping" | "Subscription" | "Others" | string;

export interface Category {
  id: string;
  name: CategoryName;
  color: string;
  isCustom: boolean;
}

export interface Expense {
  id: string;
  amount: number;
  category: CategoryName;
  date: Date;
  notes?: string;
  timestamp: number; // Unix timestamp for sorting
}

export interface MonthlyBudget {
  month: string; // Format: "YYYY-MM"
  budget: number;
  expenses: Expense[];
}

export interface BudgetState {
  currentMonth: string; // Format: "YYYY-MM"
  monthlyBudget: number;
  expenses: Expense[];
  categories: Category[];
  theme: "light" | "dark";
}

export interface MLPrediction {
  predictedEndOfMonth: number;
  overspendingRisk: number; // 0-1 probability
  daysRemaining: number;
  dailyAverage: number;
  suggestion: string;
}
