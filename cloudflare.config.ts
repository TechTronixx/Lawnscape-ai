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
      // The free plan gives 10,000 "neurons" a day. By the price list an image
      // uses up to 126, its photo check under 10 and a question about 35, so a full
      // day should stay near 9,600.
      IMAGES_PER_VISITOR: bindings.json(2),
      IMAGES_PER_DAY: bindings.json(50),
      QUESTIONS_PER_VISITOR: bindings.json(10),
      QUESTIONS_PER_DAY: bindings.json(80),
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
