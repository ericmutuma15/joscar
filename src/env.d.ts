declare module '*.png'
declare module '*.svg'
declare module '*.jpg'
declare module '*.css'

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
