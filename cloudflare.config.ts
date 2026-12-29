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
      // uses up to 126 and a question about 35, so a full day
      // stays near 9,500 with the photo check, which should add under 10 an image.
      IMAGES_PER_VISITOR: bindings.json(24),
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
