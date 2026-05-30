/**
 * Continuous corners — never sharp. Cards lean large; chips stay soft.
 */

export const radius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  "2xl": 28,
  "3xl": 32,
  card: 24,
  sheet: 28,
  input: 20,
  button: 999,
  pill: 999,
  full: 9999,
} as const;

export type RadiusKey = keyof typeof radius;
