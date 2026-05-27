/// <reference types="vite/client" />

declare global {
  interface ImportMetaEnv {
    readonly MODE: string;
    readonly DEV: boolean;
    readonly PROD: boolean;
    readonly NEXT_PUBLIC_SUPABASE_URL: string;
    readonly NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
    readonly NEXT_PUBLIC_APP_URL: string;
    readonly NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET: string;
    readonly PLAYWRIGHT_BROWSERS_PATH: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}
