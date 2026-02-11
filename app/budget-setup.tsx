import { ScrollView, Text, View, Pressable, TextInput, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useBudget } from "@/lib/budget-context";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

export default function BudgetSetupScreen() {
  const { state, setMonthlyBudget } = useBudget();
  const colors = useColors();
  const router = useRouter();

  const [budgetAmount, setBudgetAmount] = useState(state.monthlyBudget.toString());

  const handleSaveBudget = () => {
    if (!budgetAmount || parseFloat(budgetAmount) <= 0) {
      Alert.alert("Invalid Budget", "Please enter a valid budget amount");
      return;
    }

    setMonthlyBudget(parseFloat(budgetAmount));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  const handleCancel = () => {
    router.back();
  };

  const quickAmounts = [500, 1000, 1500, 2000, 2500, 3000];

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6 pb-4 border-b border-border">
          <Text className="text-2xl font-bold text-foreground">Set Monthly Budget</Text>
          <Pressable
            onPress={handleCancel}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <Ionicons name="close" size={24} color={colors.foreground} />
          </Pressable>
        </View>

        {/* Budget Input */}
        <View className="mb-8">
          <Text className="text-sm font-semibold text-muted mb-2">Monthly Budget Amount</Text>
          <View
            className="flex-row items-center border-2 rounded-lg px-4 py-4"
            style={{ borderColor: colors.primary, backgroundColor: colors.surface }}
          >
            <Text className="text-2xl font-bold text-primary mr-2">$</Text>
            <TextInput
              value={budgetAmount}
              onChangeText={setBudgetAmount}
              placeholder="0.00"
              placeholderTextColor={colors.muted}
              keyboardType="decimal-pad"
              className="flex-1 text-3xl font-bold text-foreground"
              autoFocus
            />
          </View>
          <Text className="text-xs text-muted mt-2">
            Set your total monthly spending limit
          </Text>
        </View>

        {/* Quick Select */}
        <View className="mb-8">
          <Text className="text-sm font-semibold text-muted mb-3">Quick Select</Text>
          <View className="flex-row flex-wrap gap-2">
            {quickAmounts.map((amount) => (
              <Pressable
                key={amount}
                onPress={() => {
                  setBudgetAmount(amount.toString());
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
                style={({ pressed }) => [
                  {
                    backgroundColor:
                      budgetAmount === amount.toString() ? colors.primary : colors.surface,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
                className="flex-1 min-w-[30%] rounded-lg py-3 items-center border border-border"
              >
                <Text
                  className={`font-semibold ${
                    budgetAmount === amount.toString() ? "text-white" : "text-foreground"
                  }`}
                >
                  ${amount}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Info Card */}
        <View
          className="rounded-lg p-4 mb-8"
          style={{ backgroundColor: colors.primary + "15" }}
        >
          <View className="flex-row gap-3">
            <Ionicons name="information-circle" size={20} color={colors.primary} />
            <Text className="flex-1 text-sm text-foreground leading-relaxed">
              Your budget helps track spending and predict overspending. You can change it anytime.
            </Text>
          </View>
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
            onPress={handleSaveBudget}
            style={({ pressed }) => [
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.9 : 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
              },
            ]}
            className="flex-1 rounded-lg py-3 items-center"
          >
            <Text className="text-base font-semibold text-white">Save Budget</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
