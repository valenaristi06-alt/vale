# Vale Design System

A luxury Apple-native design language for iOS-first behavioral finance. Calm, minimal, emotionally clear — not a fintech dashboard.

## Principles

| Do | Avoid |
| --- | --- |
| Soft neutrals, one sage accent | Saturated colors, neon, trading red/green |
| Large type, breathable spacing | Dense tables, small caps everywhere |
| Diffuse shadows, large radius | Sharp corners, harsh elevation |
| Blur on chrome only | Blur on body text / charts |
| One focal per screen | Competing hero metrics |

## Tokens

All tokens live in `constants/design-system/`. Use `useDesignTheme()` for runtime colors, shadows, and scheme.

### Typography

| Variant | Size / LH | Weight | Use |
| --- | --- | --- | --- |
| `display` | 52 / 56 | 600 | Single hero number |
| `hero` | 34 / 40 | 600 | Screen titles |
| `title1`–`title3` | 28→20 | 600 | Section hierarchy |
| `body` / `bodyEmphasis` | 17 / 24 | 400 / 500 | Primary copy |
| `callout` / `subhead` | 16 / 15 | 400 | Secondary |
| `footnote` / `caption` | 13 / 12 | 400 / 500 | Metadata |
| `overline` | 11 | 600 uppercase | Labels |

React: `<Text variant="hero" />` from `@/components/design-system`.

NativeWind: `text-hero`, `text-body`, `text-overline`, etc. in `tailwind.config.js`.

### Spacing (4pt grid)

`xs` 4 → `8xl` 64. Screen horizontal: **24** (`ds-2xl`). Section gap: **32** (`ds-4xl`).

### Color

Semantic names: `canvas`, `surface`, `ink`, `accent` (sage), `insight`, `border`, `progressTrack`, etc.

Light canvas `#F5F4F1`, dark `#0C0C0D`. Accent is muted sage — never electric green.

Legacy `palette.sage` aliases `accent` for gradual migration.

### Radius

`xs` 8 … `3xl` 32 · `card` 24 · `input` 20 · `pill` 999

### Elevation

| Level | Use |
| --- | --- |
| `sm` | Resting list cards |
| `md` | Default cards |
| `lg` | Hero metric |
| `float` | FAB, tab bar |

Apply with `shadowStyle(level, colors.shadow)` — always pass theme shadow color.

### Blur

| Token | Intensity | Use |
| --- | --- | --- |
| `subtle` | 24 | Rare frosted chips |
| `chrome` | 40 | Tab bar |
| `floating` | 52 | Sheets |
| `sheet` | 64 | Full overlays |

`<BlurChrome intensity="chrome" />` — Android uses opaque fallback.

### Motion

| Duration | ms | Use |
| --- | --- | --- |
| `instant` | 120 | Opacity |
| `fast` | 220 | Press feedback |
| `normal` | 320 | Screen fade |
| `slow` | 480 | Rare |

Springs: `gentle`, `snappy`, `tactile`, `celebrate` (milestones only).

Press: opacity `0.92`, scale `0.97` / `0.94` strong.

### Haptics (iOS)

| Intent | When |
| --- | --- |
| `navigate` | Cards, dismiss |
| `select` | Tabs, segments |
| `primary` | Save, FAB |
| `success` | Completed goal / save |
| `warning` | Destructive confirm only |

`triggerHaptic(intent)` or helpers in `@/lib/haptics`.

## Components

Import from `@/components/design-system`:

| Component | Role |
| --- | --- |
| `Text` | All typographic styles |
| `Button` | primary · secondary · ghost · tonal |
| `TextField` | Calm inputs with label/hint |
| `Card` | default · elevated · insight · ghost |
| `InsightCard` | Single AI insight |
| `GoalCard` | Horizontal goal tile |
| `ProgressBar` / `ProgressRing` | Quiet progress |
| `Notification` | Inline neutral/success/warning |
| `EmptyState` | One gentle CTA |
| `MetricWidget` | Hero metric block |
| `BlurChrome` | Frosted container |
| `FloatingSurface` | Float shadow wrapper |
| `SheetChrome` | Modal / sheet scaffold |
| `PressableScale` | Tactile press + haptic |
| `Divider` | Hairline separator |

Deprecated: `SurfaceCard` → use `Card`.

## Emotional UX

See `constants/design-system/emotional.ts` for copy, layout, color, and motion standards.

**Hierarchy:** one `display` per viewport → `title3` sections → cards → captions → chrome.

## Motion

Ver **`MOTION.md`** — filosofía, springs (`fluid`, `cinematic`, …), componentes en `@/components/motion`, y `MotionProvider` en el root.

## File map

```
constants/design-system/   # tokens + motion
lib/design-system/         # useDesignTheme, interaction
lib/motion/                # springs, parallax, reduced motion
components/design-system/  # UI primitives
components/motion/         # animaciones e interacción
tailwind.config.js         # NativeWind mirror
DESIGN_SYSTEM.md           # this doc
MOTION.md                  # motion e interacción
```

## Example

```tsx
import { Card, Text, Button, InsightCard } from "@/components/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

function Screen() {
  const { colors } = useDesignTheme();
  return (
    <Card variant="insight">
      <Text variant="title3">Metas</Text>
      <InsightCard message="Vas tranquilo este mes." />
      <Button label="Continuar" variant="primary" onPress={() => {}} />
    </Card>
  );
}
```
