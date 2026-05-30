/**
 * SF Pro–inspired scale: few weights, large headlines, generous line height.
 * Weights: 400 regular, 500 medium, 600 semibold only where hierarchy demands.
 */

export const fontWeight = {
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
};

export const letterSpacing = {
  tight: -1.5,
  snug: -0.8,
  normal: -0.2,
  wide: 0.2,
  wider: 0.6,
  overline: 1.2,
} as const;

export const typography = {
  display: {
    fontSize: 52,
    lineHeight: 56,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.tight,
  },
  hero: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.snug,
  },
  title1: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.normal,
  },
  title2: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.normal,
  },
  title3: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.normal,
  },
  body: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: fontWeight.regular,
    letterSpacing: 0,
  },
  bodyEmphasis: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: fontWeight.medium,
    letterSpacing: 0,
  },
  callout: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: fontWeight.regular,
    letterSpacing: 0,
  },
  subhead: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: fontWeight.regular,
    letterSpacing: 0,
  },
  footnote: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: fontWeight.regular,
    letterSpacing: 0,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.wide,
  },
  caption2: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.wider,
  },
  overline: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.overline,
    textTransform: "uppercase" as const,
  },
} as const;

export type TypographyVariant = keyof typeof typography;

/** NativeWind class map — pair with text-ink / dark:text-ink-dark */
export const typographyClasses: Record<TypographyVariant, string> = {
  display: "text-display font-semibold tracking-tight text-ink",
  hero: "text-hero font-semibold tracking-snug text-ink",
  title1: "text-title1 font-semibold text-ink",
  title2: "text-title2 font-semibold text-ink",
  title3: "text-title3 font-semibold text-ink",
  body: "text-body text-ink",
  bodyEmphasis: "text-body font-medium text-ink",
  callout: "text-callout text-ink",
  subhead: "text-subhead text-ink-muted",
  footnote: "text-footnote text-ink-muted",
  caption: "text-caption text-ink-faint",
  caption2: "text-caption2 text-ink-faint",
  overline: "text-overline font-semibold uppercase tracking-overline text-ink-faint",
};
