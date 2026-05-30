/**
 * Vale — color semantics
 * Soft neutrals, one calm accent (sage), no saturated fintech palette.
 */

export type ColorScheme = "light" | "dark";

export type SemanticColors = {
  canvas: string;
  canvasElevated: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  ink: string;
  inkMuted: string;
  inkFaint: string;
  inkInverse: string;
  accent: string;
  accentSoft: string;
  accentMuted: string;
  accentGlow: string;
  border: string;
  borderStrong: string;
  divider: string;
  fill: string;
  fillStrong: string;
  overlay: string;
  overlayHeavy: string;
  insight: string;
  progressTrack: string;
  progressFill: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  destructive: string;
  destructiveSoft: string;
  blurTint: "light" | "dark" | "default";
  tabBar: string;
  shadow: string;
};

export const lightColors: SemanticColors = {
  canvas: "#F5F4F1",
  canvasElevated: "#FAFAF8",
  surface: "#FFFFFF",
  surfaceElevated: "rgba(255,255,255,0.82)",
  surfaceMuted: "#F0EFEC",
  ink: "#1C1C1E",
  inkMuted: "#6E6E73",
  inkFaint: "#AEAEB2",
  inkInverse: "#FFFFFF",
  accent: "#4A6B5E",
  accentSoft: "#E8F0EB",
  accentMuted: "#B8CEC4",
  accentGlow: "#7A9A8C",
  border: "rgba(28,28,30,0.06)",
  borderStrong: "rgba(28,28,30,0.10)",
  divider: "rgba(28,28,30,0.04)",
  fill: "rgba(28,28,30,0.04)",
  fillStrong: "rgba(28,28,30,0.08)",
  overlay: "rgba(28,28,30,0.24)",
  overlayHeavy: "rgba(28,28,30,0.48)",
  insight: "#F2F6F4",
  progressTrack: "#ECEAE6",
  progressFill: "#4A6B5E",
  success: "#5C7A6A",
  successSoft: "#E8F0EB",
  warning: "#8A7B5C",
  warningSoft: "#F5F0E6",
  destructive: "#8B6B6B",
  destructiveSoft: "#F5EDED",
  blurTint: "light",
  tabBar: "rgba(255,255,255,0.86)",
  shadow: "#1C1C1E",
};

export const darkColors: SemanticColors = {
  canvas: "#0C0C0D",
  canvasElevated: "#121214",
  surface: "#1C1C1E",
  surfaceElevated: "rgba(44,44,46,0.72)",
  surfaceMuted: "#242426",
  ink: "#F5F5F7",
  inkMuted: "#98989D",
  inkFaint: "#636366",
  inkInverse: "#1C1C1E",
  accent: "#8BA898",
  accentSoft: "#1E2A24",
  accentMuted: "#3D5248",
  accentGlow: "#6B8F7E",
  border: "rgba(255,255,255,0.08)",
  borderStrong: "rgba(255,255,255,0.12)",
  divider: "rgba(255,255,255,0.04)",
  fill: "rgba(255,255,255,0.06)",
  fillStrong: "rgba(255,255,255,0.10)",
  overlay: "rgba(0,0,0,0.40)",
  overlayHeavy: "rgba(0,0,0,0.64)",
  insight: "#1A221E",
  progressTrack: "#2C2C2E",
  progressFill: "#8BA898",
  success: "#8BA898",
  successSoft: "#1E2A24",
  warning: "#A89A7A",
  warningSoft: "#2A2620",
  destructive: "#A88A8A",
  destructiveSoft: "#2A2222",
  blurTint: "dark",
  tabBar: "rgba(28,28,30,0.90)",
  shadow: "#000000",
};

export const colorsByScheme: Record<ColorScheme, SemanticColors> = {
  light: lightColors,
  dark: darkColors,
};

/** @deprecated Use colorsByScheme — kept for gradual migration */
export const palette = {
  light: {
    canvas: lightColors.canvas,
    surface: lightColors.surface,
    ink: lightColors.ink,
    inkMuted: lightColors.inkMuted,
    inkFaint: lightColors.inkFaint,
    sage: lightColors.accent,
    sageSoft: lightColors.accentSoft,
    sageGlow: lightColors.accentGlow,
    progressTrack: lightColors.progressTrack,
    insightTint: lightColors.insight,
    blurTint: lightColors.blurTint,
    tabBar: lightColors.tabBar,
  },
  dark: {
    canvas: darkColors.canvas,
    surface: darkColors.surface,
    ink: darkColors.ink,
    inkMuted: darkColors.inkMuted,
    inkFaint: darkColors.inkFaint,
    sage: darkColors.accent,
    sageSoft: darkColors.accentSoft,
    sageGlow: darkColors.accentGlow,
    progressTrack: darkColors.progressTrack,
    insightTint: darkColors.insight,
    blurTint: darkColors.blurTint,
    tabBar: darkColors.tabBar,
  },
} as const;
