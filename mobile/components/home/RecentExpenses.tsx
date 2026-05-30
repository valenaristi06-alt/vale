import { Pressable, Text, View } from "react-native";

import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { SymbolIcon } from "@/components/ui/SymbolIcon";
import type { Expense } from "@/data/mockDashboard";
import { formatMoney } from "@/lib/format";
import { lightTap } from "@/lib/haptics";

type RecentExpensesProps = {
  expenses: Expense[];
  sage: string;
};

export function RecentExpenses({ expenses, sage }: RecentExpensesProps) {
  return (
    <View className="mt-8">
      <View className="mb-4 flex-row items-center justify-between px-1">
        <Text className="text-[20px] font-semibold tracking-tight text-ink">
          Gastos recientes
        </Text>
        <Pressable onPress={() => void lightTap()}>
          <Text className="text-[15px] font-medium text-sage">Ver todo</Text>
        </Pressable>
      </View>

      <SurfaceCard>
        <View className="gap-1">
          {expenses.map((expense, index) => (
            <View key={expense.id}>
              <Pressable
                onPress={() => void lightTap()}
                className="flex-row items-center justify-between py-3.5"
                style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
              >
                <View className="flex-row items-center gap-3">
                  <View className="h-11 w-11 items-center justify-center rounded-2xl bg-[#F6F5F2]">
                    <SymbolIcon name={expense.symbol} size={18} color={sage} />
                  </View>
                  <View>
                    <Text className="text-[16px] font-medium text-ink">
                      {expense.merchant}
                    </Text>
                    <Text className="mt-0.5 text-[13px] text-ink-muted">
                      {expense.category} · {expense.time}
                    </Text>
                  </View>
                </View>
                <Text className="text-[16px] font-semibold text-ink">
                  −{formatMoney(expense.amount)}
                </Text>
              </Pressable>
              {index < expenses.length - 1 ? (
                <View className="h-px bg-line" />
              ) : null}
            </View>
          ))}
        </View>
      </SurfaceCard>
    </View>
  );
}
