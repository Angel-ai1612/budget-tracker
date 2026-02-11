import { ScrollView, Text, View, Pressable, TextInput, Alert, Modal } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useBudget } from "@/lib/budget-context";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Expense } from "@/lib/types";

export default function AddExpenseScreen() {
  const { state, addExpense } = useBudget();
  const colors = useColors();
  const router = useRouter();

  const [amount, setAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Food");
  const [notes, setNotes] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const handleAddExpense = () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert("Invalid Amount", "Please enter a valid amount");
      return;
    }

    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      category: selectedCategory,
      date: selectedDate,
      notes: notes.trim() || undefined,
      timestamp: selectedDate.getTime(),
    };

    addExpense(newExpense);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6 pb-4 border-b border-border">
          <Text className="text-2xl font-bold text-foreground">Add Expense</Text>
          <Pressable
            onPress={handleCancel}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <Ionicons name="close" size={24} color={colors.foreground} />
          </Pressable>
        </View>

        {/* Amount Input */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted mb-2">Amount</Text>
          <View
            className="flex-row items-center border rounded-lg px-4 py-3"
            style={{ borderColor: colors.border, backgroundColor: colors.surface }}
          >
            <Text className="text-lg font-semibold text-foreground mr-2">$</Text>
            <TextInput
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              placeholderTextColor={colors.muted}
              keyboardType="decimal-pad"
              className="flex-1 text-lg font-semibold text-foreground"
              autoFocus
            />
          </View>
        </View>

        {/* Category Selection */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted mb-2">Category</Text>
          <Pressable
            onPress={() => setShowCategoryPicker(!showCategoryPicker)}
            style={({ pressed }) => [
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            className="flex-row items-center justify-between border rounded-lg px-4 py-3"
          >
            <View className="flex-row items-center gap-2">
              <View
                className="w-4 h-4 rounded-full"
                style={{
                  backgroundColor:
                    state.categories.find((c) => c.name === selectedCategory)?.color ||
                    "#6b7280",
                }}
              />
              <Text className="text-base font-medium text-foreground">
                {selectedCategory}
              </Text>
            </View>
            <Ionicons
              name={showCategoryPicker ? "chevron-up" : "chevron-down"}
              size={20}
              color={colors.muted}
            />
          </Pressable>

          {/* Category Picker Dropdown */}
          {showCategoryPicker && (
            <View className="mt-2 bg-surface border border-border rounded-lg overflow-hidden">
              {state.categories.map((category) => (
                <Pressable
                  key={category.id}
                  onPress={() => {
                    setSelectedCategory(category.name);
                    setShowCategoryPicker(false);
                  }}
                  style={({ pressed }) => [
                    {
                      backgroundColor: pressed ? colors.border : colors.surface,
                    },
                  ]}
                  className="flex-row items-center gap-3 px-4 py-3 border-b border-border"
                >
                  <View
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <Text
                    className={`text-base font-medium ${
                      selectedCategory === category.name ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {category.name}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* Date Selection */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted mb-2">Date</Text>
          <Pressable
            style={({ pressed }) => [
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            className="flex-row items-center border rounded-lg px-4 py-3"
          >
            <Ionicons name="calendar-outline" size={20} color={colors.primary} />
            <Text className="text-base font-medium text-foreground ml-3">
              {selectedDate.toLocaleDateString()}
            </Text>
          </Pressable>
        </View>

        {/* Notes Input */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted mb-2">Notes (Optional)</Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Add a note..."
            placeholderTextColor={colors.muted}
            multiline
            numberOfLines={3}
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.foreground,
            }}
            className="border rounded-lg px-4 py-3 text-base"
          />
        </View>

        {/* Action Buttons */}
        <View className="flex-row gap-3 mt-auto pt-6">
          <Pressable
            onPress={handleCancel}
            style={({ pressed }) => [
              {
                backgroundColor: colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            className="flex-1 rounded-lg py-3 items-center"
          >
            <Text className="text-base font-semibold text-foreground">Cancel</Text>
          </Pressable>
          <Pressable
            onPress={handleAddExpense}
            style={({ pressed }) => [
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.9 : 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
              },
            ]}
            className="flex-1 rounded-lg py-3 items-center"
          >
            <Text className="text-base font-semibold text-white">Add Expense</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
