/**
 * Krea.ai - AI image generation API
 * Uses FLUX model for fast, high-quality landscape transformation
 * Docs: https://docs.krea.ai/developers/introduction
 */

const API_BASE = "https://api.krea.ai";

export interface GenerateLandscapeOptions {
  /** The original image (File or Blob) to transform */
  sourceImage: File | Blob;
  /** Description of the desired landscape transformation */
  prompt: string;
  /** Optional callback for status updates */
  onStatusUpdate?: (status: string) => void;
}

export interface GenerateLandscapeResult {
  success: true;
  imageUrl: string;
}

export interface GenerateLandscapeError {
  success: false;
  error: string;
}

interface KreaJob {
  job_id: string;
  status: "queued" | "processing" | "completed" | "failed" | "cancelled";
  completed_at?: string;
  result?: {
    urls?: string[];
    error?: string;
  };
}

interface KreaAsset {
  id: string;
  image_url: string;
}

/**
 * Get API token from environment
 */
function getApiToken(): string {
  const token = import.meta.env.VITE_KREA_API_TOKEN;
  if (!token) {
    throw new Error(
      "VITE_KREA_API_TOKEN is not configured. Please add your Krea.ai API token to .env file."
    );
  }
  return token;
}

/**
 * Delay helper for polling
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Upload an image to Krea.ai and get a public URL
 */
async function uploadImage(
  image: File | Blob,
  onStatusUpdate?: (status: string) => void
): Promise<string> {
  const apiToken = getApiToken();

  onStatusUpdate?.("Uploading your image...");

  const formData = new FormData();
  formData.append("file", image, "landscape.jpg");

  const response = await fetch(`${API_BASE}/assets`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to upload image: ${response.status} - ${errorText}`);
  }

  const asset: KreaAsset = await response.json();
  console.log("Image uploaded:", asset.image_url);

  return asset.image_url;
}

/**
 * Poll for job completion
 */
async function waitForJob(
  jobId: string,
  onStatusUpdate?: (status: string) => void
): Promise<KreaJob> {
  const apiToken = getApiToken();
  const maxAttempts = 90; // Max 3 minutes of polling (90 * 2s)
  let attempts = 0;

  while (attempts < maxAttempts) {
    const response = await fetch(`${API_BASE}/jobs/${jobId}`, {
      headers: {
        Authorization: `Bearer ${apiToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to check job status: ${response.status}`);
    }

    const job: KreaJob = await response.json();

    // Update status callback
    if (onStatusUpdate) {
      if (job.status === "queued") {
        onStatusUpdate("Waiting in queue...");
      } else if (job.status === "processing") {
        onStatusUpdate("AI is transforming your landscape...");
      }
    }

    // Check if job is complete (has completed_at timestamp)
    if (job.completed_at) {
      return job;
    }

    attempts++;
    await delay(2000); // Poll every 2 seconds
  }

  throw new Error("Job timed out after 3 minutes");
}

/**
 * Generate a transformed landscape image using Krea.ai
 *
 * This performs image-to-image transformation:
 * 1. Uploads the user's photo
 * 2. Uses it as reference for AI transformation
 * 3. Returns the transformed landscape
 */
export async function generateLandscape(
  options: GenerateLandscapeOptions
): Promise<GenerateLandscapeResult | GenerateLandscapeError> {
  const { sourceImage, prompt, onStatusUpdate } = options;

  try {
    const apiToken = getApiToken();

    // Step 1: Upload the source image
    const imageUrl = await uploadImage(sourceImage, onStatusUpdate);

    // Step 2: Build landscape transformation prompt
    const fullPrompt = `Transform this landscape: ${prompt}. Keep the same perspective and layout, but redesign with professional landscaping, beautiful garden design, high quality exterior photography.`;

    onStatusUpdate?.("Starting AI transformation...");

    // Step 3: Start image-to-image generation job
    const response = await fetch(`${API_BASE}/generate/image/bfl/flux-1-dev`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: fullPrompt,
        imageUrl: imageUrl, // Source image for img2img
        strength: 0.75, // How much to transform (0.5-0.9 good for keeping structure)
        width: 1280,
        height: 720,
        steps: 28,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Krea API error:", errorText);

      if (response.status === 401) {
        return {
          success: false,
          error:
            "Invalid API token. Please check your VITE_KREA_API_TOKEN in .env",
        };
      }

      if (response.status === 402) {
        return {
          success: false,
          error:
            "Insufficient compute units. Please add credits at krea.ai or wait for daily reset.",
        };
      }

      return {
        success: false,
        error: `API error: ${response.status} - ${errorText}`,
      };
    }

    const job: KreaJob = await response.json();
    console.log("Job created:", job.job_id);

    // Step 4: Poll for completion
    const completedJob = await waitForJob(job.job_id, onStatusUpdate);

    if (completedJob.status === "completed" && completedJob.result?.urls?.[0]) {
      onStatusUpdate?.("Downloading result...");

      // Fetch the image and create a local blob URL
      const imageResponse = await fetch(completedJob.result.urls[0]);
      if (!imageResponse.ok) {
        throw new Error("Failed to fetch generated image");
      }

      const blob = await imageResponse.blob();
      const localImageUrl = URL.createObjectURL(blob);

      return {
        success: true,
        imageUrl: localImageUrl,
      };
    }

    if (completedJob.status === "failed") {
      return {
        success: false,
        error: completedJob.result?.error || "Generation failed",
      };
    }

    return {
      success: false,
      error: `Unexpected job status: ${completedJob.status}`,
    };
  } catch (error) {
    console.error("Krea API error:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to generate image. Please try again.",
    };
  }
}
