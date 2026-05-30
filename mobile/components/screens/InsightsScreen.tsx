import { StyleSheet, Text, View } from "react-native";

import { ScreenShell } from "@/components/navigation/ScreenShell";
import { dashboardData } from "@/data/mockDashboard";
import { palette } from "@/constants/theme";
import { useColorScheme } from "@/components/useColorScheme";

const insights = [
  dashboardData.insight,
  "Tu ritmo de gasto bajó un 12% respecto a la semana pasada.",
  "Los viernes registras más compras impulsivas después de las 21:00.",
];

export function InsightsScreen() {
  const scheme = useColorScheme() ?? "light";
  const colors = palette[scheme];

  return (
    <ScreenShell
      title="Insights"
      subtitle="Observaciones humanas, no juicios."
    >
      {insights.map((line, i) => (
        <View
          key={i}
          style={[
            styles.card,
            {
              backgroundColor: i === 0 ? colors.insightTint : colors.surface,
            },
            shadow(colors.ink),
          ]}
        >
          <Text style={[styles.label, { color: colors.sage }]}>
            {i === 0 ? "Destacado" : "Patrón"}
          </Text>
          <Text style={[styles.body, { color: colors.ink }]}>{line}</Text>
        </View>
      ))}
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
  label: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  body: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
  },
});
