import type { Env } from "./env";
import { quotaFor, utcDay, visitorId } from "./quota";
import { readBody } from "./request";
import { isAllowed } from "./screen";

const MODEL = "@cf/black-forest-labs/flux-2-klein-4b";
const MAX_PROMPT = 500;
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

const FAILED = "The AI couldn't redesign this photo. Try again in a minute.";

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** The model accepts 256 to 1920 pixels a side. The site only ever asks for up to 1024. */
function readSide(value: unknown): number | null {
  const side = Number(value);
  return Number.isInteger(side) && side >= 256 && side <= 1024 ? side : null;
}

export function buildPrompt(style: string): string {
  return (
    "Edit image 0. Keep the house, walls, windows, roof, stairs, railings, swimming pool, " +
    "driveway, camera angle and lighting exactly the same. " +
    `Only redesign the outdoor ground, lawn and planting as: ${style}. ` +
    "Photorealistic exterior photo."
  );
}

/** POST /api/redesign: takes a small photo and a style, returns the redesigned photo. */
export async function redesign(request: Request, env: Env): Promise<Response> {
  const body = await readBody(request, MAX_PHOTO_BYTES + 10_000);
  if (!body) return fail(413, "That photo is too large.");

  let form: FormData;
  try {
    form = await new Response(body, {
      headers: { "Content-Type": request.headers.get("Content-Type") ?? "" },
    }).formData();
  } catch {
    return fail(400, "Send the photo and style as form data.");
  }

  const photo = form.get("photo") as unknown;
  const style = String(form.get("prompt") ?? "").trim();
  const width = readSide(form.get("width"));
  const height = readSide(form.get("height"));

  if (!(photo instanceof Blob) || !["image/png", "image/jpeg"].includes(photo.type)) {
    return fail(400, "Upload a JPG or PNG photo.");
  }
  if (photo.size > MAX_PHOTO_BYTES) return fail(413, "That photo is too large.");
  if (!style) return fail(400, "Describe the garden you want.");
  if (style.length > MAX_PROMPT) {
    return fail(400, `Keep the description under ${MAX_PROMPT} characters.`);
  }
  if (!width || !height) return fail(400, "That photo is an unsupported shape.");

  const day = utcDay();
  const visitor = await visitorId(request.headers.get("CF-Connecting-IP") ?? "local", day);
  const quota = quotaFor(env, day);
  const allowed = await quota.reserve("image", visitor);
  if (allowed === "visitor-limit") {
    return fail(429, `You've used today's ${env.IMAGES_PER_VISITOR} free designs. Come back tomorrow.`);
  }
  if (allowed === "daily-limit") {
    return fail(429, "Today's free designs are all used up. Come back tomorrow.");
  }

  let result: { image?: string };
  try {
    // A refusal counts as a use, so nobody can keep trying until something gets through.
    if (!(await isAllowed(env, photo, style))) {
      return fail(422, "Use a photo of a house or garden, and describe only the garden. This try counted.");
    }

    const input = new FormData();
    input.append("input_image_0", photo, "photo");
    input.append("prompt", buildPrompt(style));
    input.append("width", String(width));
    input.append("height", String(height));
    // Wrapping the form in a Response gives the encoded body and its boundary.
    const encoded = new Response(input);

    result = (await env.AI.run(MODEL, {
      multipart: {
        body: encoded.body!,
        contentType: encoded.headers.get("Content-Type")!,
      },
    })) as { image?: string };
  } catch (error) {
    console.error("Redesign failed:", error);
    await quota.release("image", visitor);
    return fail(502, FAILED);
  }

  // The AI ran, so this still counts. Otherwise empty results could be repeated without limit.
  if (!result.image) return fail(502, FAILED);
  // Sent as is and decoded in the browser, to stay inside the free plan's CPU limit.
  return Response.json({ image: result.image });
}
