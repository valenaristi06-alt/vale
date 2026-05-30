import { StyleSheet, Text, View } from "react-native";

import { ScreenShell } from "@/components/navigation/ScreenShell";
import { dashboardData } from "@/data/mockDashboard";
import { palette } from "@/constants/theme";
import { useColorScheme } from "@/components/useColorScheme";

const settings = [
  { label: "Moneda", value: "MXN" },
  { label: "Ritmo del mes", value: dashboardData.paceLabel },
  { label: "Claridad diaria", value: String(dashboardData.dailyScore) },
  { label: "Notificaciones", value: "Inteligentes" },
];

export function ProfileScreen() {
  const scheme = useColorScheme() ?? "light";
  const colors = palette[scheme];

  return (
    <ScreenShell
      title="Perfil"
      subtitle="Tu espacio, tu ritmo."
    >
      <View style={[styles.hero, { backgroundColor: colors.surface }, shadow(colors.ink)]}>
        <View style={[styles.avatar, { backgroundColor: colors.sageSoft }]}>
          <Text style={[styles.avatarText, { color: colors.sage }]}>V</Text>
        </View>
        <Text style={[styles.name, { color: colors.ink }]}>
          {dashboardData.userName}
        </Text>
        <Text style={[styles.caption, { color: colors.inkMuted }]}>
          Plan consciente · en calma
        </Text>
      </View>

      {settings.map((row) => (
        <View key={row.label} style={[styles.rowCard, { backgroundColor: colors.surface }, shadow(colors.ink)]}>
          <View style={styles.row}>
            <Text style={[styles.rowLabel, { color: colors.inkMuted }]}>{row.label}</Text>
            <Text style={[styles.rowValue, { color: colors.ink }]}>{row.value}</Text>
          </View>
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
  hero: {
    borderRadius: 28,
    padding: 24,
    alignItems: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "600",
  },
  name: {
    fontSize: 24,
    fontWeight: "600",
  },
  caption: {
    marginTop: 8,
    fontSize: 15,
  },
  rowCard: {
    borderRadius: 24,
    padding: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  rowLabel: {
    fontSize: 16,
  },
  rowValue: {
    fontSize: 16,
    fontWeight: "500",
  },
});
