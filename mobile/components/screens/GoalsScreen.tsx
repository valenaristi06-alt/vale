import { StyleSheet, Text, View } from "react-native";

import { ScreenShell } from "@/components/navigation/ScreenShell";
import { SymbolIcon } from "@/components/ui/SymbolIcon";
import { dashboardData } from "@/data/mockDashboard";
import { formatMoney } from "@/lib/format";
import { palette } from "@/constants/theme";
import { useColorScheme } from "@/components/useColorScheme";

export function GoalsScreen() {
  const scheme = useColorScheme() ?? "light";
  const colors = palette[scheme];

  return (
    <ScreenShell
      title="Metas"
      subtitle="Progreso real, sin presión."
    >
      {dashboardData.goals.map((goal) => {
        const ratio = Math.min(goal.progress / goal.target, 1);
        return (
          <View key={goal.id} style={[styles.card, { backgroundColor: colors.surface }, shadow(colors.ink)]}>
            <View style={styles.row}>
              <View style={[styles.icon, { backgroundColor: colors.sageSoft }]}>
                <SymbolIcon name={goal.symbol} size={20} color={colors.sage} />
              </View>
              <View style={styles.copy}>
                <Text style={[styles.title, { color: colors.ink }]}>{goal.title}</Text>
                <Text style={[styles.meta, { color: colors.inkMuted }]}>
                  {formatMoney(goal.progress)} de {formatMoney(goal.target)}
                </Text>
              </View>
              <Text style={[styles.percent, { color: colors.sage }]}>
                {Math.round(ratio * 100)}%
              </Text>
            </View>
            <View style={[styles.track, { backgroundColor: colors.progressTrack }]}>
              <View
                style={[
                  styles.fill,
                  { backgroundColor: colors.sage, width: `${ratio * 100}%` },
                ]}
              />
            </View>
          </View>
        );
      })}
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
    gap: 12,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  copy: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  meta: {
    marginTop: 4,
    fontSize: 14,
  },
  percent: {
    fontSize: 15,
    fontWeight: "600",
  },
  track: {
    marginTop: 16,
    height: 8,
    borderRadius: 999,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 999,
  },
});
