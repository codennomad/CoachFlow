/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Trainer display name burned into PDF/Story exports. */
  readonly VITE_TRAINER_NAME?: string
  /** Trainer role/subtitle burned into PDF/Story exports. */
  readonly VITE_TRAINER_ROLE?: string
  /** Trainer social handle burned into PDF/Story exports. */
  readonly VITE_TRAINER_HANDLE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
