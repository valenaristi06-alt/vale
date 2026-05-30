# Arquitectura de navegación — Vale

## Estructura

```
app/
├── _layout.tsx          → Stack raíz (tabs + modal)
├── (tabs)/
│   ├── _layout.tsx      → 5 tabs + FloatingTabBar
│   ├── index.tsx        → Home
│   ├── activity.tsx     → Actividad
│   ├── goals.tsx        → Metas
│   ├── insights.tsx     → Insights
│   └── profile.tsx      → Perfil
└── modal.tsx            → Registro rápido de gasto
```

## Principios UX

- **Invisible:** barra flotante, sin chrome pesado.
- **Calma:** transiciones `fade`, spring suave, haptics de selección.
- **Jerarquía:** `ScreenShell` con título grande + scroll que comprime el header.
- **Táctil:** escala en tabs y botones; pull-to-refresh en Actividad.

## Componentes

| Componente | Rol |
|------------|-----|
| `FloatingTabBar` | Blur iOS, indicador animado, 5 destinos |
| `TabTransition` | Fade + scale al cambiar tab |
| `ScreenShell` | Header animado, gradiente, pull refresh |
| `tabBarBottomInset()` | Padding inferior consistente |

## Flujos

- **Home → Gasto:** `router.push('/modal')` (modal fade from bottom).
- **Cambio de tab:** haptic `selection` + animación de indicador.

## Stack técnico

Expo Router (React Navigation) · Reanimated · Gesture Handler · expo-blur · expo-haptics
