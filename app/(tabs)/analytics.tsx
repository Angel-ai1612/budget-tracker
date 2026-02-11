import { ScrollView, Text, View } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useBudget } from "@/lib/budget-context";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";

export default function AnalyticsScreen() {
  const { state, getCurrentMonthExpenses, getTotalSpent } = useBudget();
  const colors = useColors();

  const currentMonthExpenses = getCurrentMonthExpenses();
  const totalSpent = getTotalSpent();
  const expensesByCategory = state.categories
    .map((cat) => ({
      name: cat.name,
      amount: currentMonthExpenses
        .filter((e) => e.category === cat.name)
        .reduce((sum, e) => sum + e.amount, 0),
      color: cat.color,
    }))
    .filter((cat) => cat.amount > 0);

  const averageExpense = currentMonthExpenses.length > 0 ? totalSpent / currentMonthExpenses.length : 0;
  const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
  const currentDay = new Date().getDate();
  const projectedTotal = (totalSpent / currentDay) * daysInMonth;

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-foreground">Analytics</Text>
          <Text className="text-sm text-muted mt-1">
            {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </Text>
        </View>

        {/* Summary Cards */}
        <View className="gap-3 mb-6">
          {/* Total Spent */}
          <View className="bg-surface rounded-xl p-4 border border-border">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-sm text-muted mb-1">Total Spent</Text>
                <Text className="text-2xl font-bold text-foreground">
                  ${totalSpent.toFixed(2)}
                </Text>
              </View>
              <View
                className="w-12 h-12 rounded-full items-center justify-center"
                style={{ backgroundColor: colors.primary + "20" }}
              >
                <Ionicons name="wallet" size={24} color={colors.primary} />
              </View>
            </View>
          </View>

          {/* Average Expense */}
          <View className="bg-surface rounded-xl p-4 border border-border">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-sm text-muted mb-1">Average Expense</Text>
                <Text className="text-2xl font-bold text-foreground">
                  ${averageExpense.toFixed(2)}
                </Text>
              </View>
              <View
                className="w-12 h-12 rounded-full items-center justify-center"
                style={{ backgroundColor: colors.warning + "20" }}
              >
                <Ionicons name="trending-up" size={24} color={colors.warning} />
              </View>
            </View>
          </View>

          {/* Projected Total */}
          <View className="bg-surface rounded-xl p-4 border border-border">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-sm text-muted mb-1">Projected Total</Text>
                <Text className="text-2xl font-bold text-foreground">
                  ${projectedTotal.toFixed(2)}
                </Text>
                <Text className="text-xs text-muted mt-1">
                  Day {currentDay} of {daysInMonth}
                </Text>
              </View>
              <View
                className="w-12 h-12 rounded-full items-center justify-center"
                style={{ backgroundColor: colors.success + "20" }}
              >
                <Ionicons name="calculator" size={24} color={colors.success} />
              </View>
            </View>
          </View>
        </View>

        {/* Category Breakdown */}
        {expensesByCategory.length > 0 && (
          <View className="mb-6">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Spending by Category
            </Text>
            <View className="bg-surface rounded-xl p-4 border border-border gap-3">
              {expensesByCategory.map((cat) => {
                const percentage = totalSpent > 0 ? (cat.amount / totalSpent) * 100 : 0;
                return (
                  <View key={cat.name}>
                    <View className="flex-row items-center justify-between mb-2">
                      <View className="flex-row items-center gap-2 flex-1">
                        <View
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        <Text className="text-sm text-foreground flex-1">{cat.name}</Text>
                      </View>
                      <View className="items-end">
                        <Text className="text-sm font-semibold text-foreground">
                          ${cat.amount.toFixed(2)}
                        </Text>
                        <Text className="text-xs text-muted">{percentage.toFixed(0)}%</Text>
                      </View>
                    </View>
                    <View className="bg-border rounded-full h-2 overflow-hidden">
                      <View
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: cat.color,
                          width: `${percentage}%`,
                        }}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Empty State */}
        {currentMonthExpenses.length === 0 && (
          <View className="flex-1 items-center justify-center py-12">
            <Ionicons name="bar-chart-outline" size={48} color={colors.muted} />
            <Text className="text-lg font-semibold text-foreground mt-4 text-center">
              No Data Yet
            </Text>
            <Text className="text-sm text-muted mt-2 text-center">
              Add expenses to see your analytics
            </Text>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
