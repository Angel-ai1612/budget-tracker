import { ScrollView, Text, View, Pressable, RefreshControl } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useBudget } from "@/lib/budget-context";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState, useMemo } from "react";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { MLPredictor } from "@/lib/ml-prediction";

export default function HomeScreen() {
  const { state, getCurrentMonthExpenses, getTotalSpent, getRemainingBudget, getExpensesByCategory } = useBudget();
  const colors = useColors();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const totalSpent = getTotalSpent();
  const remainingBudget = getRemainingBudget();
  const budgetUtilization = state.monthlyBudget > 0 ? (totalSpent / state.monthlyBudget) * 100 : 0;
  const currentMonthExpenses = getCurrentMonthExpenses();
  const expensesByCategory = getExpensesByCategory();

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setRefreshing(false);
  };

  const mlPrediction = useMemo(
    () => MLPredictor.predictEndOfMonthSpending(currentMonthExpenses, state.monthlyBudget),
    [currentMonthExpenses, state.monthlyBudget]
  );

  const handleAddExpense = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("../add-expense");
  };

  const handleBudgetEdit = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("../budget-setup");
  };

  return (
    <ScreenContainer className="bg-background p-0">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        {/* Header with Month and Settings */}
        <View className="px-6 pt-4 pb-6 bg-background border-b border-border">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-2xl font-bold text-foreground">Budget Tracker</Text>
              <Pressable
                onPress={() => router.push("./settings")}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
            >
              <Ionicons name="settings-outline" size={24} color={colors.foreground} />
            </Pressable>
          </View>
          <Text className="text-sm text-muted">{new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}</Text>
        </View>

        {/* ML Warning Banner */}
        {mlPrediction.overspendingRisk > 0.3 && state.monthlyBudget > 0 && (
          <View
            className="mx-6 mt-6 rounded-lg p-4 flex-row items-start gap-3"
            style={{
              backgroundColor:
                mlPrediction.overspendingRisk > 0.7
                  ? colors.error + "20"
                  : colors.warning + "20",
            }}
          >
            <Ionicons
              name={mlPrediction.overspendingRisk > 0.7 ? "alert-circle" : "warning"}
              size={20}
              color={mlPrediction.overspendingRisk > 0.7 ? colors.error : colors.warning}
              style={{ marginTop: 2 }}
            />
            <View className="flex-1">
              <Text
                className="text-sm font-semibold"
                style={{
                  color:
                    mlPrediction.overspendingRisk > 0.7 ? colors.error : colors.warning,
                }}
              >
                {mlPrediction.suggestion}
              </Text>
              <Text className="text-xs text-muted mt-1">
                Projected: ${mlPrediction.predictedEndOfMonth.toFixed(2)} ({mlPrediction.daysRemaining} days left)
              </Text>
            </View>
          </View>
        )}

        {/* Budget Status Card */}
        <View className="px-6 pt-6 pb-4">
          <Pressable
            onPress={handleBudgetEdit}
            style={({ pressed }) => [
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            className="rounded-2xl p-6 border"
          >
            <View className="flex-row justify-between items-start mb-4">
              <View className="flex-1">
                <Text className="text-sm text-muted mb-1">Monthly Budget</Text>
                <Text className="text-3xl font-bold text-foreground">
                  ${state.monthlyBudget.toFixed(2)}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-sm text-muted mb-1">Spent</Text>
                <Text className="text-2xl font-semibold text-foreground">
                  ${totalSpent.toFixed(2)}
                </Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View className="bg-border rounded-full h-2 mb-3 overflow-hidden">
              <View
                className="bg-primary h-full rounded-full"
                style={{
                  width: `${Math.min(budgetUtilization, 100)}%`,
                }}
              />
            </View>

            <View className="flex-row justify-between items-center">
              <Text className="text-sm font-semibold text-foreground">
                ${remainingBudget.toFixed(2)} remaining
              </Text>
              <Text className="text-xs text-muted">
                {budgetUtilization.toFixed(0)}% used
              </Text>
            </View>
          </Pressable>
        </View>

        {/* Category Breakdown */}
        {Object.keys(expensesByCategory).length > 0 && (
          <View className="px-6 pt-4 pb-4">
            <Text className="text-lg font-semibold text-foreground mb-3">Spending by Category</Text>
            <View className="bg-surface rounded-xl p-4 gap-3">
              {Object.entries(expensesByCategory).map(([category, amount]) => {
                const categoryObj = state.categories.find((c) => c.name === category);
                const categoryColor = categoryObj?.color || "#6b7280";
                return (
                  <View key={category} className="flex-row items-center justify-between">
                    <View className="flex-row items-center flex-1 gap-3">
                      <View
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: categoryColor }}
                      />
                      <Text className="text-sm text-foreground flex-1">{category}</Text>
                    </View>
                    <Text className="text-sm font-semibold text-foreground">
                      ${amount.toFixed(2)}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Recent Expenses */}
        {currentMonthExpenses.length > 0 && (
          <View className="px-6 pt-4 pb-6">
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-lg font-semibold text-foreground">Recent Expenses</Text>
              <Pressable
                onPress={() => router.push("./expenses")}
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
              >
                <Text className="text-sm text-primary font-semibold">View All</Text>
              </Pressable>
            </View>
            <View className="bg-surface rounded-xl overflow-hidden">
              {currentMonthExpenses.slice(-5).reverse().map((expense, index) => {
                const categoryObj = state.categories.find((c) => c.name === expense.category);
                const categoryColor = categoryObj?.color || "#6b7280";
                return (
                  <View
                    key={expense.id}
                    className={`flex-row items-center justify-between p-4 ${
                      index !== Math.min(4, currentMonthExpenses.length - 1) ? "border-b border-border" : ""
                    }`}
                  >
                    <View className="flex-row items-center flex-1 gap-3">
                      <View
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: categoryColor }}
                      />
                      <View className="flex-1">
                        <Text className="text-sm font-medium text-foreground">
                          {expense.category}
                        </Text>
                        <Text className="text-xs text-muted">
                          {expense.date.toLocaleDateString()}
                        </Text>
                      </View>
                    </View>
                    <Text className="text-sm font-semibold text-foreground">
                      ${expense.amount.toFixed(2)}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Empty State */}
        {currentMonthExpenses.length === 0 && state.monthlyBudget === 0 && (
          <View className="flex-1 items-center justify-center px-6 py-12">
            <Ionicons name="wallet-outline" size={48} color={colors.muted} />
            <Text className="text-lg font-semibold text-foreground mt-4 text-center">
              Get Started
            </Text>
            <Text className="text-sm text-muted mt-2 text-center">
              Set your monthly budget and start tracking expenses
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <Pressable
        onPress={handleAddExpense}
        style={({ pressed }) => [
          {
            backgroundColor: colors.primary,
            opacity: pressed ? 0.9 : 1,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
        ]}
        className="absolute bottom-6 right-6 w-14 h-14 rounded-full items-center justify-center shadow-lg"
      >
        <Ionicons name="add" size={28} color="white" />
      </Pressable>
    </ScreenContainer>
  );
}
