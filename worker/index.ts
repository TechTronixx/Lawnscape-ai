import { DurableObject } from "cloudflare:workers";
import type { Env } from "./env";
import { cleanupTime, release, reserve, sqlStore, type CounterStore } from "./quota";
import { redesign } from "./redesign";

/** Counts the images made in one day. A Durable Object handles one request at a time, so counts stay exact. */
export class DailyQuota extends DurableObject<Env> {
  private store: CounterStore;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.store = sqlStore(ctx.storage.sql);
  }

  async reserve(visitor: string) {
    // Delete this day's counts once they are no longer needed.
    if ((await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(cleanupTime());
    }
    return reserve(this.store, visitor, this.env.IMAGES_PER_VISITOR, this.env.IMAGES_PER_DAY);
  }

  release(visitor: string) {
    release(this.store, visitor);
  }

  async alarm() {
    await this.ctx.storage.deleteAll();
  }
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/redesign") {
      if (request.method !== "POST") {
        return Response.json({ error: "Use POST." }, { status: 405, headers: { Allow: "POST" } });
      }
      return redesign(request, env);
    }
    return Response.json({ error: "Not found." }, { status: 404 });
  },
} satisfies ExportedHandler<Env>;
