/**
 * Emotional UX standards — how the product should feel in use.
 */

export const emotionalUX = {
  tone: [
    "Speak like a calm coach, not a bank.",
    "One insight at a time; never stack alarms.",
    "Numbers are large and legible; labels stay quiet.",
    "Celebrate progress softly — no confetti, no gamification noise.",
  ],
  layout: [
    "One primary focal per screen.",
    "Minimum 24px horizontal breathing room.",
    "Vertical rhythm: 32px between sections, 40px before hero metrics.",
    "Never more than 3 card types visible without scroll.",
  ],
  color: [
    "Accent (sage) marks meaning, not decoration.",
    "Avoid red/green trading semantics; use muted success/warning.",
    "Dark mode: lift surfaces, don't crush blacks.",
  ],
  motion: [
    "Fade and slide — no aggressive parallax.",
    "Press feedback under 220ms perceived.",
    "Screen transitions: fade or fade-from-bottom only.",
  ],
  copy: [
    "Short sentences. No ALL CAPS except overlines.",
    "Prefer 'disponible' over 'balance'.",
    "Empty states invite one gentle next step.",
  ],
} as const;

export const componentHierarchy = {
  level1: "Hero metric / display type — single per viewport",
  level2: "Section title (title3) + supporting body",
  level3: "Cards and list content",
  level4: "Captions, metadata, tab labels",
  level5: "Overlines and system chrome",
} as const;
