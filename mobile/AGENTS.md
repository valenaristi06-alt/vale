# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

## Design

Follow `DESIGN_SYSTEM.md` and `MOTION.md`. Use tokens from `constants/design-system/` and motion from `@/components/motion` + `lib/motion`. Prefer `fluid`/`cinematic` springs — never snappy Android-like motion. Wrap app in `MotionProvider` (already in root layout).
