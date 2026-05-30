/**
 * Blur intensity rules — iOS material only on chrome (tab bar, sheets, nav).
 * Never blur primary content; keep text on solid or high-opacity surfaces.
 */

export const blur = {
  /** Rare — subtle frosted chips */
  subtle: 24,
  /** Tab bars, compact floating bars */
  chrome: 40,
  /** Modals, bottom sheets, large floating panels */
  floating: 52,
  /** Full-screen overlays, privacy screens */
  sheet: 64,
} as const;

export type BlurIntensity = keyof typeof blur;
