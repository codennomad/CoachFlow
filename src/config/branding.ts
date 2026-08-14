// Trainer / brand identity — configurable via Vite env vars.
//
// These values are burned into the exported PDF and Instagram Story images
// (see src/lib/pdf.ts and src/lib/story.ts). Override them by setting
// VITE_TRAINER_NAME / VITE_TRAINER_ROLE / VITE_TRAINER_HANDLE in a `.env`
// file (see `.env.example`). Generic fallbacks are used when unset.
export const branding = {
  /** Display name shown on exports, e.g. "Coach". */
  trainerName: import.meta.env.VITE_TRAINER_NAME ?? 'Coach',
  /** Role / subtitle shown under the name, e.g. "Personal Trainer". */
  trainerRole: import.meta.env.VITE_TRAINER_ROLE ?? 'Personal Trainer',
  /** Social handle shown on exports, e.g. "@yourhandle". */
  trainerHandle: import.meta.env.VITE_TRAINER_HANDLE ?? '@yourhandle',
} as const

/** First word of the trainer name — used for greetings. */
export const trainerFirstName = branding.trainerName.split(' ')[0]
