/** The shapes the browser and the server share. */
export interface Turn {
  question: string;
  answer: string;
}

export interface Source {
  title: string;
  source: string;
  url: string;
}

export interface Answer {
  answer: string;
  sources: Source[];
  /** covered: the AI's wording. exact: our own notes, shown when the wording failed a check. */
  status: "covered" | "exact" | "not-covered";
}

/** The day the facts in facts.ts were last checked against their sources. */
export const CHECKED_ON = "29 December 2026";
