import { expect, it } from "vitest";
import { isCrossSite, readBody } from "./request";

const post = (init: RequestInit) => new Request("https://site.test/api/ask", { method: "POST", ...init });

it("blocks calls from other websites", () => {
  expect(isCrossSite(post({ headers: { Origin: "https://other.test" } }))).toBe(true);
  expect(isCrossSite(post({ headers: { Origin: "null" } }))).toBe(true);
  expect(isCrossSite(post({ headers: { Origin: "https://site.test" } }))).toBe(false);
  expect(isCrossSite(post({}))).toBe(false);
});

it("stops reading a body with no stated length once it is too big", async () => {
  let sent = 0;
  const endless = new ReadableStream({
    pull(controller) {
      sent += 1000;
      controller.enqueue(new Uint8Array(1000));
    },
  });
  expect(await readBody(post({ body: endless, duplex: "half" } as RequestInit), 5000)).toBeNull();
  expect(sent).toBeLessThan(10_000);
  expect((await readBody(post({ body: "hello" }), 5))?.size).toBe(5);
});
