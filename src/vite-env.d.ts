/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Form backend URL (Formspree-compatible JSON POST). Leave unset to use the email fallback. */
  readonly VITE_FORM_ENDPOINT?: string
}
