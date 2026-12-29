/** The model only accepts photos smaller than 512 x 512. */
const MAX_INPUT = 510;
const OUTPUT = 1024;
const MIN_OUTPUT = 256;

export type RedesignResult =
  | { success: true; imageUrl: string }
  | { success: false; error: string };

/** Output size: longest side 1024, same shape as the photo, in steps of 16 pixels. */
function outputSize(width: number, height: number) {
  const scale = OUTPUT / Math.max(width, height);
  const side = (n: number) => Math.max(MIN_OUTPUT, Math.round((n * scale) / 16) * 16);
  return { width: side(width), height: side(height) };
}

/** Shrinks the photo in the browser, so the full-size original never leaves the device. */
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_INPUT / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const photo = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/png"));
  if (!photo) throw new Error("Could not read the photo");
  return { photo, ...outputSize(canvas.width, canvas.height) };
}

export async function redesignGarden(
  file: File,
  prompt: string,
  signal?: AbortSignal
): Promise<RedesignResult> {
  let form: FormData;
  try {
    const { photo, width, height } = await shrink(file);
    form = new FormData();
    form.append("photo", photo, "photo.png");
    form.append("prompt", prompt);
    form.append("width", String(width));
    form.append("height", String(height));
  } catch {
    return { success: false, error: "This photo couldn't be opened. Try a JPG or PNG." };
  }

  try {
    const response = await fetch("/api/redesign", { method: "POST", body: form, signal });
    const data: { image?: string; error?: string } = await response.json();
    if (!response.ok || !data.image) {
      return { success: false, error: data.error ?? "Something went wrong. Please try again." };
    }
    const bytes = Uint8Array.from(atob(data.image), (c) => c.charCodeAt(0));
    // The model returns a JPEG or PNG. PNG files start with byte 0x89.
    const type = bytes[0] === 0x89 ? "image/png" : "image/jpeg";
    return { success: true, imageUrl: URL.createObjectURL(new Blob([bytes], { type })) };
  } catch {
    return { success: false, error: "Couldn't reach the server. Check your connection and try again." };
  }
}
