import { StyleSheet, Text, View } from "react-native";

import { ScreenShell } from "@/components/navigation/ScreenShell";
import { dashboardData } from "@/data/mockDashboard";
import { formatMoney } from "@/lib/format";
import { palette } from "@/constants/theme";
import { useColorScheme } from "@/components/useColorScheme";

export function ActivityScreen() {
  const items = [
    ...dashboardData.recentExpenses,
    ...dashboardData.recentExpenses.map((item) => ({
      ...item,
      id: `${item.id}-week`,
      time: "Esta semana",
    })),
    ...dashboardData.recentExpenses.map((item) => ({
      ...item,
      id: `${item.id}-month`,
      time: "Este mes",
    })),
  ];
  const scheme = useColorScheme() ?? "light";
  const colors = palette[scheme];

  return (
    <ScreenShell
      title="Actividad"
      subtitle="Tu línea de tiempo consciente, sin ruido."
      enablePullRefresh
      onRefresh={async () => {
        await new Promise((r) => setTimeout(r, 600));
      }}
    >
      {items.map((item) => (
        <View key={item.id} style={[styles.card, { backgroundColor: colors.surface }, shadow(colors.ink)]}>
          <View style={styles.row}>
            <View>
              <Text style={[styles.title, { color: colors.ink }]}>
                {item.merchant}
              </Text>
              <Text style={[styles.meta, { color: colors.inkMuted }]}>
                {item.category} · {item.time}
              </Text>
            </View>
            <Text style={[styles.amount, { color: colors.ink }]}>
              −{formatMoney(item.amount)}
            </Text>
          </View>
        </View>
      ))}
      <View style={[styles.note, { backgroundColor: colors.sageSoft }]}>
        <Text style={[styles.noteText, { color: colors.inkMuted }]}>
          Desliza hacia abajo para actualizar. Cada gasto registrado refuerza tu
          claridad emocional.
        </Text>
      </View>
    </ScreenShell>
  );
}

function shadow(color: string) {
  return {
    shadowColor: color,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 3,
  };
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
  },
  meta: {
    marginTop: 4,
    fontSize: 14,
  },
  amount: {
    fontSize: 16,
    fontWeight: "600",
  },
  note: {
    borderRadius: 24,
    padding: 20,
  },
  noteText: {
    fontSize: 15,
    lineHeight: 22,
  },
});
