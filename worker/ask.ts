import type { Answer, Turn } from "./api";
import type { Env } from "./env";
import { FACTS } from "./facts";
import { quotaFor, utcDay, visitorId } from "./quota";
import { readBody } from "./request";

const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const MAX_QUESTION = 300;
const MAX_TURNS = 3;
const MAX_BODY_BYTES = 50_000;
const MAX_ANSWER_TOKENS = 500;
const NOT_COVERED = "NOT_COVERED";

const NO_ANSWER: Answer = {
  answer:
    "I don't have a checked source for that, so I won't guess. I can help with rent increases, notice, moving out, deposits, repairs, rent disputes and garden permissions.",
  sources: [],
  status: "not-covered",
};

const SYSTEM = `You explain Dubai's rules for renting a home, in plain English, to tenants.

Rules:
- Use only the facts below. Never add anything from memory.
- After each statement, add the id of the fact it came from in square brackets, like [deposit].
- People ask with everyday examples. Treat a broken AC, a leak or a faulty appliance as a repair, and answer from the general fact.
- If the facts don't answer the question, reply with only ${NOT_COVERED}.
- Copy numbers exactly as written. Don't calculate; the rent check on the page does that.
- Don't say who would win a case, predict rents or recommend an area. Reply ${NOT_COVERED} to those.
- The facts are only about Dubai. Reply ${NOT_COVERED} for other places.
- Answer in at most 90 words, without headings.

Facts:
${FACTS.map((fact) => `[${fact.id}] ${fact.title}: ${fact.text}`).join("\n")}`;

const UNITS: Record<string, number> = { million: 1e6, m: 1e6, thousand: 1e3, k: 1e3 };

/** Every number in a text as a plain value, so "2 million" matches "2,000,000". */
export function numbersIn(text: string): Set<number> {
  const found = text
    .replace(/^\s*\d+[.)]\s/gm, "") // list markers
    .matchAll(/(\d[\d,]*(?:\.\d+)?)\s*(million|thousand|m|k)?\b/gi);
  return new Set(
    Array.from(found, ([, digits, unit]) =>
      Number(digits.replaceAll(",", "")) * (unit ? UNITS[unit.toLowerCase()] : 1)
    )
  );
}

/** Turns the model's reply into an answer, and refuses wording it can't back up. */
export function checkReply(reply: string, question: string): Answer {
  if (reply.includes(NOT_COVERED)) return NO_ANSWER;

  const ids = new Set(Array.from(reply.matchAll(/[a-z]+(?:-[a-z]+)*(?=[^[\]]*\])/g), ([id]) => id));
  const cited = FACTS.filter((fact) => ids.has(fact.id));
  if (cited.length === 0) return NO_ANSWER;

  const sources = cited.map(({ title, source, url }) => ({ title, source, url }));
  const answer = reply
    .replace(/\s*\[[a-z, -]+\]/g, "")
    .replaceAll("**", "")
    .trim();

  const known = numbersIn([question, ...cited.map((fact) => fact.text)].join("\n"));
  const invented = [...numbersIn(answer)].some((value) => !known.has(value));
  if (invented) {
    return { answer: cited.map((fact) => fact.text).join("\n\n"), sources, status: "exact" };
  }
  return { answer, sources, status: "covered" };
}

const FAILED = "This couldn't be answered just now. Try again in a minute.";

const fail = (status: number, error: string) => Response.json({ error }, { status });

function readTurns(value: unknown): Turn[] {
  if (!Array.isArray(value)) return [];
  return value
    .slice(-MAX_TURNS)
    .filter((turn) => typeof turn?.question === "string" && typeof turn?.answer === "string")
    .map((turn) => ({
      question: turn.question.slice(0, MAX_QUESTION),
      answer: turn.answer.slice(0, 1000),
    }));
}

/** POST /api/ask: answers a question about renting in Dubai from the checked facts. */
export async function ask(request: Request, env: Env): Promise<Response> {
  const raw = await readBody(request, MAX_BODY_BYTES);
  if (!raw) return fail(413, "That question is too large.");

  let body: { question?: unknown; history?: unknown } | null;
  try {
    body = JSON.parse(await raw.text());
  } catch {
    return fail(400, "Send the question as JSON.");
  }

  const question = typeof body?.question === "string" ? body.question.trim() : "";
  if (!question) return fail(400, "Type a question first.");
  if (question.length > MAX_QUESTION) {
    return fail(400, `Keep the question under ${MAX_QUESTION} characters.`);
  }

  const day = utcDay();
  const visitor = await visitorId(request.headers.get("CF-Connecting-IP") ?? "local", day);
  const quota = quotaFor(env, day);
  const allowed = await quota.reserve("question", visitor);
  if (allowed === "visitor-limit") {
    return fail(429, `You've used today's ${env.QUESTIONS_PER_VISITOR} free questions. Come back tomorrow.`);
  }
  if (allowed === "daily-limit") {
    return fail(429, "Today's free questions are all used up. Come back tomorrow.");
  }

  let result: { choices?: { message?: { content?: string | null } }[] };
  try {
    const history = readTurns(body?.history).flatMap((turn) => [
      { role: "user" as const, content: turn.question },
      { role: "assistant" as const, content: turn.answer },
    ]);
    result = (await env.AI.run(MODEL, {
      messages: [
        { role: "system", content: SYSTEM },
        ...history,
        { role: "user", content: question },
      ],
      max_completion_tokens: MAX_ANSWER_TOKENS,
      temperature: 0.2,
      chat_template_kwargs: { enable_thinking: false },
    })) as typeof result;
  } catch (error) {
    console.error("Question failed:", error);
    await quota.release("question", visitor);
    return fail(502, FAILED);
  }

  // The AI ran, so this still counts. Otherwise empty replies could be repeated without limit.
  const reply = result.choices?.[0]?.message?.content;
  return reply ? Response.json(checkReply(reply, question)) : fail(502, FAILED);
}
