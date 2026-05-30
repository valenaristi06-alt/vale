/**
 * iOS-inspired 4pt base grid with breathable screen rhythm.
 * Prefer 24px horizontal screen padding; vertical sections at 32–40.
 */

export const spacing = {
  /** 4 — micro gaps, icon nudge */
  xs: 4,
  /** 8 — tight inline groups */
  sm: 8,
  /** 12 — compact card padding */
  md: 12,
  /** 16 — default inner padding */
  lg: 16,
  /** 20 — comfortable list rows */
  xl: 20,
  /** 24 — screen horizontal padding, card padding */
  "2xl": 24,
  /** 28 — section gaps */
  "3xl": 28,
  /** 32 — major section breaks */
  "4xl": 32,
  /** 40 — hero breathing room */
  "5xl": 40,
  /** 48 — large vertical rhythm */
  "6xl": 48,
  /** 56 — display sections */
  "7xl": 56,
  /** 64 — rare full-bleed offsets */
  "8xl": 64,
} as const;

export const layout = {
  screenPaddingX: spacing["2xl"],
  screenPaddingTop: spacing.lg,
  sectionGap: spacing["4xl"],
  cardPaddingX: spacing["2xl"],
  cardPaddingY: spacing["2xl"],
  listRowMinHeight: 52,
  tabBarClearance: spacing["6xl"],
  maxContentWidth: 428,
} as const;

export type SpacingKey = keyof typeof spacing;
