import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Env } from "./env";
import { networkOf, release, reserve, visitorId, type CounterStore, type Kind } from "./quota";
import { buildPrompt, redesign } from "./redesign";

// Cloudflare has this built in. Node 22, which runs the tests, doesn't.
Object.assign(Uint8Array.prototype, {
  toBase64(this: Uint8Array) {
    return Buffer.from(this).toString("base64");
  },
});

const mapStore = (): CounterStore => {
  const map = new Map<string, number>();
  return { get: (k) => map.get(k), put: (k, v) => void map.set(k, v) };
};

const run = vi.fn();
const check = vi.fn();
const verdict = (content: string) => ({ choices: [{ message: { content } }] });
let env: Env;

beforeEach(() => {
  run.mockReset().mockResolvedValue({ image: "aW1hZ2U=" });
  check.mockReset().mockResolvedValue(verdict("ALLOW"));
  const store = mapStore();
  const quota = {
    reserve: async (kind: Kind, v: string) => reserve(store, kind, v, 2, 3),
    release: async (kind: Kind, v: string) => release(store, kind, v),
  };
  env = {
    AI: { run: (model: string, input: unknown) => (model.includes("gemma") ? check : run)(model, input) },
    QUOTA: { idFromName: (name: string) => name, get: () => quota },
    IMAGES_PER_VISITOR: 2,
    IMAGES_PER_DAY: 3,
  } as unknown as Env;
});

function send(fields: Record<string, string | Blob> = {}, ip = "1.1.1.1") {
  const form = new FormData();
  const all = {
    photo: new Blob(["photo"], { type: "image/png" }),
    prompt: "a desert garden",
    width: "1024",
    height: "688",
    ...fields,
  };
  for (const [key, value] of Object.entries(all)) form.append(key, value);
  return redesign(
    new Request("https://site.test/api/redesign", {
      method: "POST",
      body: form,
      headers: { "CF-Connecting-IP": ip },
    }),
    env
  );
}

describe("POST /api/redesign", () => {
  it("sends the photo, size and wrapped prompt to the model", async () => {
    const response = await send();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ image: "aW1hZ2U=" });

    const { multipart } = run.mock.calls[0][1];
    const sent = await new Response(multipart.body, {
      headers: { "Content-Type": multipart.contentType },
    }).formData();
    expect(sent.get("prompt")).toBe(buildPrompt("a desert garden"));
    expect(sent.get("width")).toBe("1024");
    expect(sent.get("input_image_0")).toBeInstanceOf(Blob);
  });

  it.each([
    ["no description", { prompt: "  " }, 400],
    ["a long description", { prompt: "x".repeat(501) }, 400],
    ["a file that isn't a photo", { photo: new Blob(["x"], { type: "text/html" }) }, 400],
    ["a size the model can't make", { width: "4000" }, 400],
    ["a huge photo", { photo: new Blob([new Uint8Array(2 * 1024 * 1024 + 1)], { type: "image/png" }) }, 413],
  ])("rejects %s without calling the model", async (_name, fields, status) => {
    expect((await send(fields)).status).toBe(status);
    expect(run).not.toHaveBeenCalled();
  });

  it("stops a visitor after 2 images, and the site after 3", async () => {
    expect((await send()).status).toBe(200);
    expect((await send()).status).toBe(200);
    expect((await send()).status).toBe(429);
    expect((await send({}, "2.2.2.2")).status).toBe(200);
    expect((await send({}, "3.3.3.3")).status).toBe(429);
    expect(run).toHaveBeenCalledTimes(3);
  });

  it("doesn't count failed images", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    run.mockRejectedValue(new Error("busy"));
    for (let i = 0; i < 4; i++) expect((await send()).status).toBe(502);
  });
});

it.each(["BLOCK", "", "ALLOW or BLOCK", "I would ALLOW it"])(
  "makes no image when the check says %j",
  async (content) => {
    check.mockResolvedValue(verdict(content));
    expect((await send()).status).toBe(422);
    expect((await send()).status).toBe(422);
    expect((await send()).status).toBe(429);
    expect(run).not.toHaveBeenCalled();
  }
);

it("makes no image when the check fails to run", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  check.mockRejectedValue(new Error("busy"));
  for (let i = 0; i < 3; i++) expect((await send()).status).toBe(502);
  expect(run).not.toHaveBeenCalled();
});

it("counts empty results, because the AI did run", async () => {
  run.mockResolvedValue({});
  expect((await send()).status).toBe(502);
  expect((await send()).status).toBe(502);
  expect((await send()).status).toBe(429);
});

it("treats one home's IPv6 addresses as one visitor", () => {
  expect(networkOf("2001:db8:1:2:aaaa::1")).toBe(networkOf("2001:0DB8:1:2:3:4:5:6"));
  expect(networkOf("2001:db8::1")).toBe("2001:db8:0:0");
  expect(networkOf("2001:db8:1:3::1")).not.toBe(networkOf("2001:db8:1:2::1"));
  expect(networkOf("1.1.1.1")).toBe("1.1.1.1");
});

it("doesn't store the visitor's IP address", async () => {
  const id = await visitorId("1.1.1.1", "2026-12-29");
  expect(id).not.toContain("1.1.1.1");
  expect(id).not.toBe(await visitorId("1.1.1.1", "2026-12-30"));
});
