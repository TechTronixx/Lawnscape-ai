import type { Answer, Turn } from "../../worker/api";

export type { Answer };

export interface Exchange extends Answer {
  question: string;
}

export async function askGuide(
  question: string,
  history: Turn[]
): Promise<{ answer: Answer } | { error: string }> {
  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        history: history.map(({ question, answer }) => ({ question, answer })),
      }),
    });
    const data: Answer & { error?: string } = await response.json();
    if (!response.ok) return { error: data.error ?? "Something went wrong. Please try again." };
    return { answer: data };
  } catch {
    return { error: "Couldn't reach the server. Check your connection and try again." };
  }
}
