import type { DailyQuota } from "./index";

export interface Env {
  AI: Ai;
  QUOTA: DurableObjectNamespace<DailyQuota>;
  IMAGES_PER_VISITOR: number;
  IMAGES_PER_DAY: number;
  QUESTIONS_PER_VISITOR: number;
  QUESTIONS_PER_DAY: number;
}
