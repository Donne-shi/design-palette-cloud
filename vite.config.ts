// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import path from "node:path";
import { loadEnv } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Load all (non-VITE_) env vars into process.env so server routes (email queue,
// auth webhook, cron) can read SUPABASE_SERVICE_ROLE_KEY, LOVABLE_API_KEY, etc.
// Do NOT expose these to the client — only mirror into process.env on the server.
const serverEnv = loadEnv(process.env.NODE_ENV || "development", process.cwd(), "");
// Leave VITE_* variables for Vite to load from the active build mode. Injecting
// them here would lock the browser bundle to values from .env (the legacy
// Lovable project) and override .env.preview during a migration build.
Object.assign(
  process.env,
  Object.fromEntries(
    Object.entries(serverEnv).filter(([key]) => !key.startsWith("VITE_")),
  ),
);

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    resolve: {
      alias: {
        // Pin every `entities` import to the hoisted v4.5.0 copy. React Email's
        // htmlparser2 needs ./lib/decode.js, which v5+ removed.
        "entities/lib/decode.js": path.resolve(process.cwd(), "node_modules/entities/lib/decode.js"),
        "entities/lib/encode.js": path.resolve(process.cwd(), "node_modules/entities/lib/encode.js"),
        "entities": path.resolve(process.cwd(), "node_modules/entities"),
      },
    },
  },
});
