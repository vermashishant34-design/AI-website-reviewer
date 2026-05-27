export type ClientEnv = {
  NEXT_PUBLIC_SUPABASE_URL: string;
  NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
  NEXT_PUBLIC_APP_URL: string;
  NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET: string;
  NEXT_PUBLIC_SITE_NAME: string;
};

export type ServerEnv = ClientEnv & {
  SUPABASE_SERVICE_ROLE_KEY: string;
  GEMINI_API_KEY: string;
  LIGHTHOUSE_API_KEY: string;
  PLAYWRIGHT_BROWSERS_PATH: string;
};

function assertEnv(key: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${key}. ` +
        `Set ${key} in Vercel Project Settings or local .env before deploying.`,
    );
  }
  return value;
}

function getEnvValue(key: string): string | undefined {
  // Check import.meta.env first (for client bundle) with original key
  if (typeof import.meta !== "undefined" && import.meta.env && import.meta.env[key]) {
    return import.meta.env[key];
  }
  // Check import.meta.env with VITE_ prefix if original is NEXT_PUBLIC_
  if (key.startsWith("NEXT_PUBLIC_")) {
    const viteKey = "VITE_" + key.slice("NEXT_PUBLIC_".length);
    if (typeof import.meta !== "undefined" && import.meta.env && import.meta.env[viteKey]) {
      return import.meta.env[viteKey];
    }
  }
  // Fall back to process.env (for server bundle) with original key
  if (process.env[key]) {
    return process.env[key];
  }
  // Fall back to process.env with VITE_ prefix
  if (key.startsWith("NEXT_PUBLIC_")) {
    const viteKey = "VITE_" + key.slice("NEXT_PUBLIC_".length);
    if (process.env[viteKey]) {
      return process.env[viteKey];
    }
  }
  return undefined;
}

export function getClientEnv(): ClientEnv {
  return {
    NEXT_PUBLIC_SUPABASE_URL: assertEnv(
      "NEXT_PUBLIC_SUPABASE_URL",
      getEnvValue("NEXT_PUBLIC_SUPABASE_URL"),
    ),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: assertEnv(
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      getEnvValue("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
    ),
    NEXT_PUBLIC_APP_URL: assertEnv("NEXT_PUBLIC_APP_URL", getEnvValue("NEXT_PUBLIC_APP_URL")),
    NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET:
      getEnvValue("NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET") ?? "screenshots",
    NEXT_PUBLIC_SITE_NAME: getEnvValue("NEXT_PUBLIC_SITE_NAME") ?? "Lumina AI",
  };
}

export function getServerEnv(): ServerEnv {
  return {
    NEXT_PUBLIC_SUPABASE_URL: assertEnv(
      "NEXT_PUBLIC_SUPABASE_URL",
      getEnvValue("NEXT_PUBLIC_SUPABASE_URL"),
    ),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: assertEnv(
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      getEnvValue("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
    ),
    NEXT_PUBLIC_APP_URL: assertEnv("NEXT_PUBLIC_APP_URL", getEnvValue("NEXT_PUBLIC_APP_URL")),
    NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET:
      getEnvValue("NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET") || "screenshots",
    NEXT_PUBLIC_SITE_NAME: getEnvValue("NEXT_PUBLIC_SITE_NAME") || "Lumina AI",
    SUPABASE_SERVICE_ROLE_KEY: assertEnv(
      "SUPABASE_SERVICE_ROLE_KEY",
      process.env.SUPABASE_SERVICE_ROLE_KEY,
    ),
    GEMINI_API_KEY: assertEnv("GEMINI_API_KEY", process.env.GEMINI_API_KEY),
    LIGHTHOUSE_API_KEY: assertEnv("LIGHTHOUSE_API_KEY", process.env.LIGHTHOUSE_API_KEY),
    PLAYWRIGHT_BROWSERS_PATH: process.env.PLAYWRIGHT_BROWSERS_PATH || "0",
  };
}
