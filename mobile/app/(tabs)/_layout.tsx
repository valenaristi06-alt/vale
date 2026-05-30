import { Tabs } from "expo-router";

import { palette } from "@/constants/theme";
import { useColorScheme } from "@/components/useColorScheme";

export default function TabLayout() {
  const scheme = useColorScheme() ?? "light";
  const colors = palette[scheme];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: "fade",
        lazy: true,
        sceneStyle: {
          backgroundColor: colors.canvas,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Inicio" }} />
      <Tabs.Screen name="activity" options={{ title: "Actividad" }} />
      <Tabs.Screen name="goals" options={{ title: "Metas" }} />
      <Tabs.Screen name="insights" options={{ title: "Insights" }} />
      <Tabs.Screen name="profile" options={{ title: "Perfil" }} />
    </Tabs>
  );
}
