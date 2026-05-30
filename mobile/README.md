# Vale — app móvil

Dashboard y pantallas de la app iOS/Android.

## Arrancar

```bash
# Desde la raíz del repo:
npm run dev

# O desde esta carpeta:
npm start
```

**`i`** = simulador iPhone · **QR** = Expo Go en tu teléfono

## Navegación (5 tabs)

| Tab | Ruta |
|-----|------|
| Inicio | `/(tabs)/` |
| Actividad | `/(tabs)/activity` |
| Metas | `/(tabs)/goals` |
| Insights | `/(tabs)/insights` |
| Perfil | `/(tabs)/profile` |

Barra flotante con blur: `components/navigation/FloatingTabBar.tsx`  
Detalle: [docs/NAVIGATION.md](./docs/NAVIGATION.md)

## Pantalla principal

- Ruta: `app/(tabs)/index.tsx`
- UI: `components/home/HomeDashboard.tsx`

## Stack

Expo · React Native · TypeScript · NativeWind · Reanimated · Moti · Blur · Haptics · SF Symbols

## Si algo falla

```bash
npx expo start --clear
```
