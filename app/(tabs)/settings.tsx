import { ScrollView, Text, View, Pressable, Switch, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useBudget } from "@/lib/budget-context";
import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

export default function SettingsScreen() {
  const { state, setTheme, setMonthlyBudget } = useBudget();
  const colors = useColors();
  const colorScheme = useColorScheme();

  const handleThemeToggle = (value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTheme(value ? "dark" : "light");
  };

  const handleResetBudget = () => {
    Alert.alert("Reset Budget", "Are you sure you want to reset your monthly budget?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reset",
        style: "destructive",
        onPress: () => {
          setMonthlyBudget(0);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        },
      },
    ]);
  };

  const SettingRow = ({
    icon,
    title,
    subtitle,
    action,
  }: {
    icon: string;
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
  }) => (
    <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
      <View className="flex-row items-center gap-3 flex-1">
        <Ionicons name={icon as any} size={24} color={colors.primary} />
        <View className="flex-1">
          <Text className="text-sm font-medium text-foreground">{title}</Text>
          {subtitle && <Text className="text-xs text-muted mt-1">{subtitle}</Text>}
        </View>
      </View>
      {action}
    </View>
  );

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-foreground">Settings</Text>
        </View>

        {/* Appearance Section */}
        <View className="mb-6">
          <Text className="text-xs font-semibold text-muted uppercase mb-2 px-4">
            Appearance
          </Text>
          <View className="bg-surface rounded-xl overflow-hidden border border-border">
            <SettingRow
              icon="moon-outline"
              title="Dark Mode"
              subtitle={state.theme === "dark" ? "Enabled" : "Disabled"}
              action={
                <Switch
                  value={state.theme === "dark"}
                  onValueChange={handleThemeToggle}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={state.theme === "dark" ? colors.primary : colors.muted}
                />
              }
            />
          </View>
        </View>

        {/* Budget Section */}
        <View className="mb-6">
          <Text className="text-xs font-semibold text-muted uppercase mb-2 px-4">
            Budget
          </Text>
          <View className="bg-surface rounded-xl overflow-hidden border border-border">
            <SettingRow
              icon="wallet-outline"
              title="Monthly Budget"
              subtitle={`Current: $${state.monthlyBudget.toFixed(2)}`}
              action={
                <Ionicons name="chevron-forward" size={20} color={colors.muted} />
              }
            />
            <Pressable
              onPress={handleResetBudget}
              style={({ pressed }) => [
                {
                  backgroundColor: pressed ? colors.border : "transparent",
                },
              ]}
            >
              <SettingRow
                icon="refresh-outline"
                title="Reset Budget"
                subtitle="Clear current budget"
              />
            </Pressable>
          </View>
        </View>

        {/* Categories Section */}
        <View className="mb-6">
          <Text className="text-xs font-semibold text-muted uppercase mb-2 px-4">
            Categories
          </Text>
          <View className="bg-surface rounded-xl overflow-hidden border border-border">
            <SettingRow
              icon="pricetag-outline"
              title="Manage Categories"
              subtitle={`${state.categories.length} categories`}
              action={
                <Ionicons name="chevron-forward" size={20} color={colors.muted} />
              }
            />
          </View>
        </View>

        {/* About Section */}
        <View className="mb-6">
          <Text className="text-xs font-semibold text-muted uppercase mb-2 px-4">
            About
          </Text>
          <View className="bg-surface rounded-xl overflow-hidden border border-border">
            <SettingRow
              icon="information-circle-outline"
              title="About Budget Tracker"
              subtitle="Version 1.0.0"
            />
            <SettingRow
              icon="help-circle-outline"
              title="Help & Feedback"
              subtitle="Send us your feedback"
            />
          </View>
        </View>

        {/* Info Text */}
        <View className="px-4 py-6">
          <Text className="text-xs text-muted text-center leading-relaxed">
            Budget Tracker helps you manage your monthly expenses and predict overspending with machine learning insights.
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
