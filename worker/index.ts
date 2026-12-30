import { DurableObject } from "cloudflare:workers";
import type { Env } from "./env";
import { ask } from "./ask";
import { cleanupTime, release, reserve, sqlStore, type CounterStore, type Kind } from "./quota";
import { readMessage } from "./message";
import { redesign } from "./redesign";
import { isCrossSite } from "./request";

/** Counts the images and questions of one day. A Durable Object handles one request at a time, so counts stay exact. */
export class DailyQuota extends DurableObject<Env> {
  private store: CounterStore;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.store = sqlStore(ctx.storage.sql);
  }

  async reserve(kind: Kind, visitor: string) {
    // Delete this day's counts once they are no longer needed.
    if ((await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(cleanupTime());
    }
    const [perVisitor, perDay] =
      kind === "image"
        ? [this.env.IMAGES_PER_VISITOR, this.env.IMAGES_PER_DAY]
        : [this.env.QUESTIONS_PER_VISITOR, this.env.QUESTIONS_PER_DAY];
    return reserve(this.store, kind, visitor, perVisitor, perDay);
  }

  release(kind: Kind, visitor: string) {
    release(this.store, kind, visitor);
  }

  async alarm() {
    await this.ctx.storage.deleteAll();
  }
}

const ROUTES: Record<string, (request: Request, env: Env) => Promise<Response>> = {
  "/api/redesign": redesign,
  "/api/ask": ask,
  "/api/message": readMessage,
};

export default {
  async fetch(request, env) {
    const handler = ROUTES[new URL(request.url).pathname];
    if (!handler) return Response.json({ error: "Not found." }, { status: 404 });
    if (request.method !== "POST") {
      return Response.json({ error: "Use POST." }, { status: 405, headers: { Allow: "POST" } });
    }
    if (isCrossSite(request)) {
      return Response.json({ error: "Use the site to do this." }, { status: 403 });
    }
    return handler(request, env);
  },
} satisfies ExportedHandler<Env>;
