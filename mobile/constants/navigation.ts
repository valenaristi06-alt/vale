import type { Ionicons } from "@expo/vector-icons";

export const TAB_BAR_HEIGHT = 64;
export const TAB_BAR_HORIZONTAL_MARGIN = 20;
export const TAB_BAR_BOTTOM_GAP = 10;

export type TabRoute = "index" | "activity" | "goals" | "insights" | "profile";

export type TabConfig = {
  name: TabRoute;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconFocused: keyof typeof Ionicons.glyphMap;
};

export const MAIN_TABS: TabConfig[] = [
  { name: "index", label: "Inicio", icon: "home-outline", iconFocused: "home" },
  {
    name: "activity",
    label: "Actividad",
    icon: "pulse-outline",
    iconFocused: "pulse",
  },
  { name: "goals", label: "Metas", icon: "flag-outline", iconFocused: "flag" },
  {
    name: "insights",
    label: "Insights",
    icon: "sparkles-outline",
    iconFocused: "sparkles",
  },
  {
    name: "profile",
    label: "Perfil",
    icon: "person-outline",
    iconFocused: "person",
  },
];

export function tabBarBottomInset(safeBottom: number) {
  return safeBottom + TAB_BAR_BOTTOM_GAP + TAB_BAR_HEIGHT + 16;
}
