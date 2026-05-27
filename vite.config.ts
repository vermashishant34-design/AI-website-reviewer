// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig((env) => {
  const { mode } = env;
  const loadedEnv = loadEnv(mode, process.cwd(), "");
  const envDefine = {};

  // Set process.env for server-side
  for (const [key, value] of Object.entries(loadedEnv)) {
    process.env[key] = value;

    // Define all NEXT_PUBLIC_ and VITE_ variables for import.meta.env
    if (key.startsWith("NEXT_PUBLIC_") || key.startsWith("VITE_")) {
      envDefine[`import.meta.env.${key}`] = JSON.stringify(value);
    }
  }

  return {
    tanstackStart: {
      server: { entry: "server" },
    },
    vite: {
      define: envDefine,
      build: {
        chunkSizeWarningLimit: 2000,
      },
    },
  };
});
