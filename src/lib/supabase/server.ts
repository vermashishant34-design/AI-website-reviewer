import { createClient } from "@supabase/supabase-js";
import { getServerEnv } from "../env";
import type { Database } from "./types";

const env = getServerEnv();

export const supabaseAdmin = createClient<Database>(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      persistSession: false,
    },
    global: {
      headers: {
        "x-website-insights-server": "backend",
      },
    },
  },
);

export function createSupabaseServerClient(accessToken?: string | null) {
  return createClient<Database>(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      persistSession: false,
    },
    global: {
      headers: {
        Authorization: accessToken
          ? `Bearer ${accessToken}`
          : `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      },
    },
  });
}

export const STORAGE_BUCKET = env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET;
