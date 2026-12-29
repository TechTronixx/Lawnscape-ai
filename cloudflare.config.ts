import { bindings, defineConfig, exports } from "cf/config";

export default defineConfig({
  worker: {
    name: "lawnscape-ai",
    compatibilityDate: "2026-12-25",
    entrypoint: "./worker/index.ts",
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
    env: {
      // Each image uses roughly 110 of the 10,000 free "neurons" a day.
      IMAGES_PER_VISITOR: bindings.json(2),
      IMAGES_PER_DAY: bindings.json(60),
      QUOTA: bindings.durableObject({
        worker: "lawnscape-ai",
        exportName: "DailyQuota",
      }),
      AI: bindings.ai({}),
    },
    exports: {
      DailyQuota: exports.durableObject({ storage: "sqlite" }),
    },
  },
});
