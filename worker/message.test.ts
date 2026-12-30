import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Env } from "./env";
import { checkDetails, readMessage } from "./message";

const TODAY = "2026-12-30";
const message = "Dear tenant, your contract ends 30 April. Rent goes from AED 85,000 to 100k, an 18% increase.";
const details = { currentRent: 85000, newRent: 100000, rentPeriod: "year", percent: 18, contractEnd: "2027-04-30", sentOn: null };
const empty = { currentRent: null, newRent: null, percent: null, contractEnd: null, sentOn: null };

describe("checkDetails", () => {
  it("reads the rents and dates", () => {
    expect(checkDetails("```json\n" + JSON.stringify(details) + "\n```", message, TODAY)).toEqual({
      currentRent: 85000, newRent: 100000, percent: 18, contractEnd: "2027-04-30", sentOn: null,
    });
  });

  it("drops numbers that aren't in the message", () => {
    const reply = JSON.stringify({ ...details, currentRent: 90000, percent: 17.6 });
    expect(checkDetails(reply, message, TODAY)).toMatchObject({ currentRent: null, newRent: 100000, percent: null });
  });

  it("turns monthly rent into yearly rent", () => {
    const reply = JSON.stringify({ currentRent: 5000, newRent: 6000, rentPeriod: "month" });
    expect(checkDetails(reply, "Now 5,000 a month, new 6,000", TODAY)).toMatchObject({ currentRent: 60000, newRent: 72000 });
  });

  it("reads Arabic digits", () => {
    const reply = JSON.stringify({ newRent: 95000 });
    expect(checkDetails(reply, "الإيجار الجديد ٩٥٬٠٠٠ درهم", TODAY).newRent).toBe(95000);
  });

  it.each(["2027-02-30", "2031-01-01", "30 April", "<b>", 5])("drops the date %s", (contractEnd) => {
    expect(checkDetails(JSON.stringify({ contractEnd }), message, TODAY).contractEnd).toBeNull();
  });

  it.each(["I can't help", "", "null", "{broken"])("returns nothing for %j", (reply) => {
    expect(checkDetails(reply, message, TODAY)).toEqual(empty);
  });
});

describe("POST /api/message", () => {
  const run = vi.fn();
  const reserve = vi.fn();
  const release = vi.fn();
  let env: Env;
  beforeEach(() => {
    run.mockReset().mockResolvedValue({ choices: [{ message: { content: JSON.stringify(details) } }] });
    reserve.mockReset().mockResolvedValue("ok");
    release.mockReset();
    env = { AI: { run }, QUOTA: { idFromName: (n: string) => n, get: () => ({ reserve, release }) } } as unknown as Env;
  });
  const send = (body: unknown) =>
    readMessage(new Request("https://site.test/api/message", { method: "POST", body: JSON.stringify(body) }), env);

  it("returns the details", async () => {
    const response = await send({ message });
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ newRent: 100000 });
  });

  it.each([{}, null, { message: "  " }, { message: "x".repeat(1501) }])("rejects %j without calling the AI", async (body) => {
    expect((await send(body)).status).toBe(400);
    expect(run).not.toHaveBeenCalled();
  });

  it("stops at the daily limit", async () => {
    reserve.mockResolvedValue("visitor-limit");
    expect((await send({ message })).status).toBe(429);
    expect(run).not.toHaveBeenCalled();
  });

  it("gives the use back and keeps the message out of the logs when the AI fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    run.mockRejectedValue(new Error(`bad input: ${message}`));
    expect((await send({ message })).status).toBe(502);
    expect(release).toHaveBeenCalledOnce();
    expect(JSON.stringify(log.mock.calls)).not.toContain("85,000");
  });
});
