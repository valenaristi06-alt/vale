# Vale

App **móvil** (iOS primero) de claridad financiera. Hecha con **Expo + React Native**.

## Cómo arrancar (siempre esto)

Desde la carpeta del proyecto:

```bash
npm run dev
```

Eso abre **Expo** (la app del celular), no la web.

Luego en la terminal:

- Pulsa **`i`** → simulador de iPhone
- O escanea el QR con **Expo Go** en tu teléfono

## Carpeta importante

Todo el código de la app está en:

```
mobile/
├── app/              → pantallas (Home = dashboard)
├── components/home/  → UI del dashboard
└── data/             → datos de prueba
```

## Comandos útiles

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Inicia Expo (desarrollo) |
| `npm run ios` | Abre simulador iOS directo |
| `npm run android` | Abre emulador Android |

## ¿Y localhost en el navegador?

Eso era el proyecto **web** (Next.js), aparte. Ya no es el flujo principal.

Si algún día lo necesitas: `npm run dev:web` → `http://localhost:3000`

## Más detalle

Ver [mobile/README.md](./mobile/README.md)
