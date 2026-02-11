import { ScrollView, Text, View, Pressable, FlatList, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useBudget } from "@/lib/budget-context";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

export default function ExpensesScreen() {
  const { state, getCurrentMonthExpenses, removeExpense } = useBudget();
  const colors = useColors();
  const router = useRouter();

  const currentMonthExpenses = getCurrentMonthExpenses().sort(
    (a, b) => b.timestamp - a.timestamp
  );

  const handleDeleteExpense = (id: string) => {
    Alert.alert("Delete Expense", "Are you sure you want to delete this expense?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          removeExpense(id);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        },
      },
    ]);
  };

  const renderExpenseItem = ({ item }: any) => {
    const categoryObj = state.categories.find((c) => c.name === item.category);
    const categoryColor = categoryObj?.color || "#6b7280";

    return (
      <Pressable
        style={({ pressed }) => [
          {
            backgroundColor: pressed ? colors.border : colors.surface,
          },
        ]}
        className="flex-row items-center justify-between px-4 py-3 border-b border-border"
      >
        <View className="flex-row items-center flex-1 gap-3">
          <View
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: categoryColor }}
          />
          <View className="flex-1">
            <Text className="text-sm font-medium text-foreground">
              {item.category}
            </Text>
            <Text className="text-xs text-muted">
              {item.date.toLocaleDateString()} {item.date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </Text>
            {item.notes && (
              <Text className="text-xs text-muted mt-1">{item.notes}</Text>
            )}
          </View>
        </View>
        <View className="items-end gap-2">
          <Text className="text-sm font-semibold text-foreground">
            ${item.amount.toFixed(2)}
          </Text>
          <Pressable
            onPress={() => handleDeleteExpense(item.id)}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <Ionicons name="trash-outline" size={16} color={colors.error} />
          </Pressable>
        </View>
      </Pressable>
    );
  };

  return (
    <ScreenContainer className="bg-background p-0">
      {/* Header */}
      <View className="px-6 pt-4 pb-4 bg-background border-b border-border">
        <Text className="text-2xl font-bold text-foreground">Expenses</Text>
        <Text className="text-sm text-muted mt-1">
          {currentMonthExpenses.length} expense{currentMonthExpenses.length !== 1 ? "s" : ""} this month
        </Text>
      </View>

      {/* Expenses List */}
      {currentMonthExpenses.length > 0 ? (
        <FlatList
          data={currentMonthExpenses}
          renderItem={renderExpenseItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          className="bg-surface mx-4 mt-4 rounded-xl overflow-hidden"
        />
      ) : (
        <View className="flex-1 items-center justify-center px-6 py-12">
          <Ionicons name="receipt-outline" size={48} color={colors.muted} />
          <Text className="text-lg font-semibold text-foreground mt-4 text-center">
            No Expenses Yet
          </Text>
          <Text className="text-sm text-muted mt-2 text-center">
            Start tracking your spending by adding your first expense
          </Text>
        </View>
      )}
    </ScreenContainer>
  );
}
