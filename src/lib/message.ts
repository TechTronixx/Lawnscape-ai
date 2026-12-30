import type { MessageDetails } from "../../worker/api";

export async function readMessage(message: string): Promise<{ details: MessageDetails } | { error: string }> {
  try {
    const response = await fetch("/api/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    const data: MessageDetails & { error?: string } = await response.json();
    if (!response.ok) return { error: data.error ?? "Something went wrong. You can type the details instead." };
    return { details: data };
  } catch {
    return { error: "Couldn't reach the server. You can type the details instead." };
  }
}
