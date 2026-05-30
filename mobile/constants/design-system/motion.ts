import type { WithSpringConfig, WithTimingConfig } from "react-native-reanimated";

/**
 * Motion tokens — springs suaves, timing cinematográfico, parallax sutil.
 * Prioridad: damping alto, stiffness moderada (nunca “snappy”).
 */

export const duration = {
  instant: 120,
  fast: 240,
  normal: 360,
  slow: 520,
  deliberate: 680,
  counter: 1100,
} as const;

export const easing = {
  /** Entrada suave — ease-out cubic */
  enter: { duration: duration.normal } satisfies WithTimingConfig,
  exit: { duration: duration.fast } satisfies WithTimingConfig,
  counter: { duration: duration.counter } satisfies WithTimingConfig,
} as const;

/** Springs inspirados en UIKit — fluidos, sin rebote comercial */
export const spring = {
  /** Preset por defecto — press, cards */
  fluid: {
    damping: 26,
    stiffness: 220,
    mass: 0.85,
    overshootClamping: true,
  } satisfies WithSpringConfig,
  /** Tabs, indicadores, ajustes finos */
  gentle: {
    damping: 24,
    stiffness: 200,
    mass: 0.9,
    overshootClamping: true,
  } satisfies WithSpringConfig,
  /** Entrada de pantalla, onboarding, modales */
  cinematic: {
    damping: 28,
    stiffness: 180,
    mass: 1,
    overshootClamping: true,
  } satisfies WithSpringConfig,
  /** Iconos tab — respuesta corta */
  tactile: {
    damping: 20,
    stiffness: 260,
    mass: 0.75,
    overshootClamping: true,
  } satisfies WithSpringConfig,
  /** Overscroll / gestos elásticos ligeros */
  elastic: {
    damping: 18,
    stiffness: 160,
    mass: 1.1,
    overshootClamping: false,
  } satisfies WithSpringConfig,
  /** Hitos — único momento con un poco de vida */
  celebrate: {
    damping: 14,
    stiffness: 140,
    mass: 1,
    overshootClamping: false,
  } satisfies WithSpringConfig,
  /** @deprecated Usar `fluid` */
  snappy: {
    damping: 26,
    stiffness: 220,
    mass: 0.85,
    overshootClamping: true,
  } satisfies WithSpringConfig,
} as const;

export type SpringPreset = keyof typeof spring;

export const press = {
  opacity: 0.94,
  scale: 0.98,
  scaleStrong: 0.96,
  scaleFab: 0.96,
} as const;

export const stagger = {
  itemMs: 48,
  maxItems: 10,
  initialDelayMs: 80,
} as const;

/** Parallax — multiplicadores de scroll (sutil) */
export const parallax = {
  background: 0.35,
  header: 0.15,
  card: 0.08,
  fadeStart: 0,
  fadeEnd: 120,
} as const;

export const transition = {
  tab: { opacity: [0.96, 1], scale: [0.988, 1], duration: duration.normal },
  modal: { translateY: 28, opacity: [0, 1], spring: "cinematic" as const },
  screen: { translateY: 16, opacity: [0.97, 1], spring: "cinematic" as const },
  float: { translateY: 20, opacity: [0, 1], spring: "cinematic" as const },
} as const;

export const scroll = {
  eventThrottle: 16,
  decelerationRate: "normal" as const,
  bounces: true,
} as const;
