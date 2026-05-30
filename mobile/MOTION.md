# Sistema de motion e interacción — Vale

El movimiento es parte central de la experiencia: debe sentirse **viva, calmada y bellamente ingenierizada**.

## Filosofía

| Sensación | Cómo lograrla |
| --- | --- |
| Mantequillosa | 60fps, `scrollEventThrottle: 16`, springs con `overshootClamping` |
| Táctil | Escala 0.98 al press + haptic alineado (`hapticMotionMap`) |
| Cinematográfica | Entradas con `cinematic` spring + fade, no slides genéricos |
| Inteligente emocionalmente | `celebrate` solo en hitos; día a día = `fluid` / `gentle` |

### Evitar

- Springs rígidos tipo Android (`stiffness` > 300)
- Rebotes en cada tap
- Parallax fuerte o confetti
- Transiciones `slide_from_right` por defecto en todo el stack

## Tokens (`constants/design-system/motion.ts`)

### Springs

| Preset | Uso |
| --- | --- |
| `fluid` | Default — botones, cards, release de press |
| `gentle` | Tabs, indicadores |
| `cinematic` | Pantallas, modales, onboarding |
| `tactile` | Iconos de tab |
| `elastic` | Gestos con overscroll ligero |
| `celebrate` | Rachas / metas — **raro** |

### Duración

`instant` 120ms → `deliberate` 680ms · contadores `counter` 1100ms con ease-out cúbico.

### Parallax

Multiplicadores de scroll: fondo `0.35`, header `0.15` — ver `lib/motion/scroll-parallax.ts`.

## Componentes (`components/motion/`)

| Componente | Rol |
| --- | --- |
| `MotionProvider` | Respeta “Reducir movimiento” |
| `FadeEnter` / `FloatEnter` | Entradas suaves |
| `StaggerGroup` | Lista escalonada en home / shells |
| `ImmersiveScrollView` | Scroll + parallax de fondo |
| `DynamicScreenHeader` | Header que comprime con scroll |
| `AnimatedCard` | Card con `FadeInDown` |
| `AnimatedCounter` | Números con desaceleración + haptic al asentar |
| `FloatingFAB` | FAB con entrada flotante |
| `SoftLoader` | Skeleton con pulso Moti |
| `SharedTransition` | Shared elements (`sharedTransitionTag`) |
| `OnboardingTransition` | Pan elástico entre pasos |
| `ParallaxLayer` | Capa con desplazamiento |

## Utilidades (`lib/motion/`)

- `springConfig`, `runSpring`, `runCalmTiming`, `staggerDelay`
- `headerCompress`, `titleLift`, `parallaxTranslate`
- `useReducedMotion`

## Haptics + motion

Ver `motion-philosophy.ts` → `hapticMotionMap` y `microinteractions`.

```ts
import { triggerHaptic } from "@/lib/haptics";
import { hapticMotionMap } from "@/constants/design-system";

void triggerHaptic(hapticMotionMap.tabChange);
```

## Ejemplo — pantalla con scroll inmersivo

```tsx
import { ImmersiveScrollView, StaggerGroup, FloatingFAB } from "@/components/motion";

<ImmersiveScrollView backgroundLayer={<Gradient />} bottomInset={inset}>
  <StaggerGroup>
    <Hero />
    <InsightCard message="..." />
  </StaggerGroup>
</ImmersiveScrollView>
```

## Stack

- **Reanimated** — springs, layout entering, scroll, shared transitions
- **Moti** — `SoftLoader` (pulso suave)
- **Gesture Handler** — `OnboardingTransition`, root `GestureHandlerRootView`

## Integración actual

- Tabs: `TabTransition` (fade + micro-escala)
- Home: `ImmersiveScrollView` + `StaggerGroup` + `FloatingFAB`
- Modal: `FloatEnter`
- `ScreenShell`: `DynamicScreenHeader` + stagger
- Tab bar / `PressableScale`: springs `fluid` / `gentle` / `tactile`

---

*Documento complementario a `DESIGN_SYSTEM.md`.*
