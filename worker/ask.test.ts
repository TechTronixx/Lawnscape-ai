import { beforeEach, describe, expect, it, vi } from "vitest";
import { ask, checkReply, numbersIn } from "./ask";
import type { Env } from "./env";
import { FACTS } from "./facts";
import { release, reserve, type CounterStore, type Kind } from "./quota";

const run = vi.fn();
let env: Env;

const reply = (content: string) => ({ choices: [{ message: { content } }] });

beforeEach(() => {
  run.mockReset().mockResolvedValue(reply("You need 90 days' notice [notice-period]."));
  const map = new Map<string, number>();
  const store: CounterStore = { get: (k) => map.get(k), put: (k, v) => void map.set(k, v) };
  const quota = {
    reserve: async (kind: Kind, v: string) => reserve(store, kind, v, 2, 3),
    release: async (kind: Kind, v: string) => release(store, kind, v),
  };
  env = {
    AI: { run },
    QUOTA: { idFromName: (name: string) => name, get: () => quota },
    QUESTIONS_PER_VISITOR: 2,
  } as unknown as Env;
});

const send = (body: unknown) =>
  ask(new Request("https://site.test/api/ask", { method: "POST", body: JSON.stringify(body) }), env);

describe("checkReply", () => {
  it("returns the answer with its sources and no ids", () => {
    const result = checkReply("It must be 90 days [notice-period]. A **sale** doesn't end it [sale, notice-period].", "Notice?");
    expect(result.status).toBe("covered");
    expect(result.answer).toBe("It must be 90 days. A sale doesn't end it.");
    expect(result.sources.map((s) => s.title)).toEqual(["90 days' notice of a change", "If the home is sold"]);
  });

  it("shows our own notes when the AI invents a number", () => {
    const result = checkReply("You get 6 months' notice [eviction-expiry].", "Can I be evicted?");
    expect(result.status).toBe("exact");
    expect(result.answer).toBe(FACTS.find((f) => f.id === "eviction-expiry")!.text);
  });

  it.each(["NOT_COVERED", "Buy in the Marina, it will go up.", "It is 4% [made-up-source]."])(
    "gives no answer for %s",
    (text) => expect(checkReply(text, "?").status).toBe("not-covered")
  );
});

it("reads numbers the same way however they are written", () => {
  expect(numbersIn("AED 2 million")).toEqual(numbersIn("AED 2,000,000"));
  expect(numbersIn("0.25% of AED 10,212.50")).toEqual(new Set([0.25, 10212.5]));
});

describe("POST /api/ask", () => {
  it("sends only the last 3 turns", async () => {
    const history = Array.from({ length: 5 }, (_, i) => ({ question: `q${i}`, answer: `a${i}` }));
    expect((await send({ question: "What are the fees?", history })).status).toBe(200);
    const { messages } = run.mock.calls[0][1];
    expect(messages).toHaveLength(8);
    expect(messages[1].content).toBe("q2");
  });

  it.each([{}, null, { question: " " }, { question: "x".repeat(301) }])(
    "rejects a bad question without calling the AI",
    async (body) => {
      expect((await send(body)).status).toBe(400);
      expect(run).not.toHaveBeenCalled();
    }
  );

  it("stops at the daily limit and doesn't count failures", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    run.mockRejectedValueOnce(new Error("busy"));
    expect((await send({ question: "Fees?" })).status).toBe(502);
    expect((await send({ question: "Fees?" })).status).toBe(200);
    expect((await send({ question: "Fees?" })).status).toBe(200);
    expect((await send({ question: "Fees?" })).status).toBe(429);
  });
});
