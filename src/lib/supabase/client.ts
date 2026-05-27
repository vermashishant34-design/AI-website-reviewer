import { createClient } from "@supabase/supabase-js";
import { getClientEnv } from "../env";
import type { Database } from "./types";

const env = getClientEnv();

export const supabase = createClient<Database>(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      detectSessionInUrl: true,
    },
    global: {
      headers: {
        "x-website-insights-client": "frontend",
      },
    },
  },
);
