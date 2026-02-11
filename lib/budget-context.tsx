import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BudgetState, Expense, Category, CategoryName } from "./types";

const DEFAULT_CATEGORIES: Category[] = [
  { id: "food", name: "Food", color: "#f59e0b", isCustom: false },
  { id: "shopping", name: "Shopping", color: "#ec4899", isCustom: false },
  { id: "subscription", name: "Subscription", color: "#8b5cf6", isCustom: false },
  { id: "others", name: "Others", color: "#6b7280", isCustom: false },
];

const INITIAL_STATE: BudgetState = {
  currentMonth: new Date().toISOString().slice(0, 7),
  monthlyBudget: 0,
  expenses: [],
  categories: DEFAULT_CATEGORIES,
  theme: "light",
};

type BudgetAction =
  | { type: "SET_MONTHLY_BUDGET"; payload: number }
  | { type: "ADD_EXPENSE"; payload: Expense }
  | { type: "REMOVE_EXPENSE"; payload: string }
  | { type: "UPDATE_EXPENSE"; payload: Expense }
  | { type: "SET_EXPENSES"; payload: Expense[] }
  | { type: "ADD_CATEGORY"; payload: Category }
  | { type: "REMOVE_CATEGORY"; payload: string }
  | { type: "SET_THEME"; payload: "light" | "dark" }
  | { type: "SET_CURRENT_MONTH"; payload: string }
  | { type: "LOAD_STATE"; payload: BudgetState };

function budgetReducer(state: BudgetState, action: BudgetAction): BudgetState {
  switch (action.type) {
    case "SET_MONTHLY_BUDGET":
      return { ...state, monthlyBudget: action.payload };

    case "ADD_EXPENSE":
      return { ...state, expenses: [...state.expenses, action.payload] };

    case "REMOVE_EXPENSE":
      return {
        ...state,
        expenses: state.expenses.filter((e) => e.id !== action.payload),
      };

    case "UPDATE_EXPENSE":
      return {
        ...state,
        expenses: state.expenses.map((e) => (e.id === action.payload.id ? action.payload : e)),
      };

    case "SET_EXPENSES":
      return { ...state, expenses: action.payload };

    case "ADD_CATEGORY":
      return { ...state, categories: [...state.categories, action.payload] };

    case "REMOVE_CATEGORY":
      return {
        ...state,
        categories: state.categories.filter((c) => c.id !== action.payload),
      };

    case "SET_THEME":
      return { ...state, theme: action.payload };

    case "SET_CURRENT_MONTH":
      return { ...state, currentMonth: action.payload };

    case "LOAD_STATE":
      return action.payload;

    default:
      return state;
  }
}

interface BudgetContextType {
  state: BudgetState;
  setMonthlyBudget: (amount: number) => void;
  addExpense: (expense: Expense) => void;
  removeExpense: (id: string) => void;
  updateExpense: (expense: Expense) => void;
  setExpenses: (expenses: Expense[]) => void;
  addCategory: (category: Category) => void;
  removeCategory: (id: string) => void;
  setTheme: (theme: "light" | "dark") => void;
  setCurrentMonth: (month: string) => void;
  getCurrentMonthExpenses: () => Expense[];
  getTotalSpent: () => number;
  getRemainingBudget: () => number;
  getExpensesByCategory: () => Record<CategoryName, number>;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export function BudgetProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(budgetReducer, INITIAL_STATE);
  const [isLoaded, setIsLoaded] = React.useState(false);

  // Load state from AsyncStorage on mount
  useEffect(() => {
    loadState();
  }, []);

  // Save state to AsyncStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      saveState();
    }
  }, [state, isLoaded]);

  async function loadState() {
    try {
      const saved = await AsyncStorage.getItem("budget_state");
      if (saved) {
        const parsedState = JSON.parse(saved);
        // Convert date strings back to Date objects
        const expensesWithDates = parsedState.expenses.map((e: any) => ({
          ...e,
          date: new Date(e.date),
        }));
        dispatch({
          type: "LOAD_STATE",
          payload: { ...parsedState, expenses: expensesWithDates },
        });
      }
      setIsLoaded(true);
    } catch (error) {
      console.error("Failed to load budget state:", error);
      setIsLoaded(true);
    }
  }

  async function saveState() {
    try {
      await AsyncStorage.setItem("budget_state", JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save budget state:", error);
    }
  }

  const getCurrentMonthExpenses = () => {
    return state.expenses.filter((e) => e.date.toISOString().slice(0, 7) === state.currentMonth);
  };

  const getTotalSpent = () => {
    return getCurrentMonthExpenses().reduce((sum, e) => sum + e.amount, 0);
  };

  const getRemainingBudget = () => {
    return Math.max(0, state.monthlyBudget - getTotalSpent());
  };

  const getExpensesByCategory = () => {
    const result: Record<CategoryName, number> = {};
    getCurrentMonthExpenses().forEach((expense) => {
      result[expense.category] = (result[expense.category] || 0) + expense.amount;
    });
    return result;
  };

  const value: BudgetContextType = {
    state,
    setMonthlyBudget: (amount) => dispatch({ type: "SET_MONTHLY_BUDGET", payload: amount }),
    addExpense: (expense) => dispatch({ type: "ADD_EXPENSE", payload: expense }),
    removeExpense: (id) => dispatch({ type: "REMOVE_EXPENSE", payload: id }),
    updateExpense: (expense) => dispatch({ type: "UPDATE_EXPENSE", payload: expense }),
    setExpenses: (expenses) => dispatch({ type: "SET_EXPENSES", payload: expenses }),
    addCategory: (category) => dispatch({ type: "ADD_CATEGORY", payload: category }),
    removeCategory: (id) => dispatch({ type: "REMOVE_CATEGORY", payload: id }),
    setTheme: (theme) => dispatch({ type: "SET_THEME", payload: theme }),
    setCurrentMonth: (month) => dispatch({ type: "SET_CURRENT_MONTH", payload: month }),
    getCurrentMonthExpenses,
    getTotalSpent,
    getRemainingBudget,
    getExpensesByCategory,
  };

  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>;
}

export function useBudget() {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error("useBudget must be used within a BudgetProvider");
  }
  return context;
}
