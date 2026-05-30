import type { ViewStyle } from "react-native";

/**
 * Quiet elevation — diffuse shadows, never harsh drop shadows.
 * Prefer border + subtle shadow; reserve strong shadow for floating chrome.
 */

export const shadow = {
  none: {
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  /** Resting cards */
  sm: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  /** Default card */
  md: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 3,
  },
  /** Hero / featured surfaces */
  lg: {
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
    elevation: 5,
  },
  /** FAB, tab bar */
  float: {
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 32,
    elevation: 8,
  },
} as const;

export type ShadowLevel = keyof typeof shadow;

export function shadowStyle(level: ShadowLevel, shadowColor: string): ViewStyle {
  return { ...shadow[level], shadowColor };
}
