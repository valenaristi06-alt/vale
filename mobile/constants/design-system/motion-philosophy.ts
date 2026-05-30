/**
 * Filosofía de motion e interacción — Vale
 * El movimiento comunica calma, intención y confianza emocional.
 */

export const motionPrinciples = {
  esencia: [
    "Suave, orgánico y cinematográfico — nunca robótico ni flash.",
    "Cada animación responde a una intención emocional, no solo a un cambio de estado.",
    "Continuidad entre pantallas: el ojo nunca pierde el hilo visual.",
    "Menos movimiento = más premium; si dudas, reduce amplitud y velocidad.",
  ],
  evitar: [
    "Springs muy rígidos o rebotes exagerados (estética Android/snappy).",
    "Transiciones genéricas slide-from-right en todo el stack.",
    "Parallax agresivo o confetti en logros rutinarios.",
    "Animaciones > 600ms sin propósito narrativo.",
  ],
  sensacion: [
    "Mantequilla: 60fps, scroll con inercia nativa.",
    "Táctil: escala sutil al presionar + haptic alineado.",
    "Viva: contadores, headers y cards respiran con el scroll.",
    "Inteligente: celebrar solo hitos; el día a día es tranquilo.",
  ],
} as const;

/** Cuándo usar cada preset de spring — ver motion.ts */
export const springUsage = {
  fluid: "Default: botones, cards, regreso de press — amortiguación alta.",
  gentle: "Indicadores, tabs, micro-ajustes de layout.",
  cinematic: "Entrada de pantallas, onboarding, modales.",
  tactile: "Iconos de tab, chips — respuesta corta pero suave.",
  elastic: "Gestos con overscroll ligero (pull, arrastre de sheet).",
  celebrate: "Solo rachas, metas completadas — uso raro.",
} as const;

export const hapticMotionMap = {
  pressIn: "navigate",
  pressPrimary: "primary",
  tabChange: "select",
  saveSuccess: "success",
  counterSettle: "select",
  pullRefreshRelease: "navigate",
  destructiveConfirm: "warning",
} as const;

export const microinteractions = {
  cardPress: { scale: 0.98, spring: "fluid" as const, haptic: "navigate" as const },
  fabPress: { scale: 0.96, spring: "fluid" as const, haptic: "primary" as const },
  tabIcon: { scale: 0.92, spring: "tactile" as const, haptic: "select" as const },
  listRow: { opacity: 0.94, spring: "gentle" as const, haptic: "navigate" as const },
  modalPresent: { translateY: 24, opacity: 0, spring: "cinematic" as const },
  screenEnter: { translateY: 12, opacity: 0.96, spring: "cinematic" as const },
} as const;
