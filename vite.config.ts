// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { cloudflare } from "@cloudflare/vite-plugin";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
//
// cloudflare() is added to vite.plugins with `apply: "serve"` so it only activates during
// `vite dev`. During build, @lovable.dev/vite-tanstack-config already adds cloudflare().
// This enables Miniflare to provide real D1 bindings (FOOTBALL_DB) to server functions in dev.
// `persistState` keeps D1 data across restarts using .wrangler/state (local Miniflare).
// `remoteBindings: false` ensures we never try to connect to Cloudflare remote during dev.
const devOnlyCloudflarePlugins = cloudflare({
  viteEnvironment: { name: "ssr" },
  persistState: true,
  remoteBindings: false,
}).map((plugin) => ({
  ...plugin,
  apply: "serve" as const,
}));

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    plugins: devOnlyCloudflarePlugins,
    preview: {
      allowedHosts: ['.trycloudflare.com'],
    },
  },
});
