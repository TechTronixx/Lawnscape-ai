import { defineConfig } from "vitest/config";

// Kept separate from vite.config.ts so tests run without the Cloudflare plugin.
export default defineConfig({
  test: { include: ["worker/**/*.test.ts", "src/**/*.test.ts"] },
});
