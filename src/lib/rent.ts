/**
 * Dubai's rent increase rules for homes, worked out with plain arithmetic, no AI.
 * Decree No. 43 of 2013 sets the limits. Article 14 of Law No. 26 of 2007 (as amended)
 * sets the 90 days. Sources are in worker/facts.ts.
 */
export type IndexResult =
  | { kind: "unknown" }
  /** The increase the official index allows, in percent */
  | { kind: "percent"; value: number }
  /** The average yearly rent the official index gives for similar homes */
  | { kind: "average"; value: number };

export interface RentCase {
  current: number;
  asked: number;
  /** Dates as yyyy-mm-dd, or empty when not known */
  contractEnd: string;
  toldOn: string;
  index: IndexResult;
}

export type AmountVerdict = "no-increase" | "allowed" | "too-high" | "borderline" | "unknown";
export type NoticeVerdict = "on-time" | "late" | "unknown";

export const HIGHEST_CAP = 20;
export const NOTICE_DAYS = 90;
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * The most the rent can go up, in percent, by how far it sits below the average.
 * The decree says "up to 10%" then "11% to 20%", and nothing about 10.5%. In those gaps
 * this returns both limits, lowest first.
 */
export function capsFor(percentBelow: number): [low: number, high: number] {
  if (percentBelow > 40) return [20, 20];
  if (percentBelow >= 31) return [15, 15];
  if (percentBelow > 30) return [10, 15];
  if (percentBelow >= 21) return [10, 10];
  if (percentBelow > 20) return [5, 10];
  if (percentBelow >= 11) return [5, 5];
  if (percentBelow > 10) return [0, 5];
  return [0, 0];
}

/** The lowest official average that would allow this increase. Only for increases up to 20%. */
export function averageNeeded(current: number, percent: number): number {
  const below = percent <= 5 ? 0.11 : percent <= 10 ? 0.21 : percent <= 15 ? 0.31 : 0.4;
  return current / (1 - below);
}

const toDay = (date: string) => Date.parse(`${date}T00:00:00Z`) / DAY_MS;

function checkAmount({ current, asked, index }: RentCase) {
  const percent = ((asked - current) / current) * 100;
  const most = (cap: number) => Math.floor(current * (1 + cap / 100) + 1e-6);
  if (asked <= current) return { verdict: "no-increase" as AmountVerdict, percent };

  if (index.kind === "unknown") {
    if (asked > most(HIGHEST_CAP)) {
      return { verdict: "too-high" as AmountVerdict, percent, cap: HIGHEST_CAP, highestRent: most(HIGHEST_CAP) };
    }
    return { verdict: "unknown" as AmountVerdict, percent, averageNeeded: averageNeeded(current, percent) };
  }

  const below = index.kind === "average" ? ((index.value - current) / index.value) * 100 : undefined;
  const [low, high] =
    index.kind === "average"
      ? capsFor(below!)
      : [Math.min(index.value, HIGHEST_CAP), Math.min(index.value, HIGHEST_CAP)];
  const verdict: AmountVerdict =
    asked <= most(low) ? "allowed" : asked <= most(high) ? "borderline" : "too-high";
  const cap = verdict === "too-high" ? high : low;
  return { verdict, percent, below, cap, highestRent: most(cap) };
}

function checkNotice({ contractEnd, toldOn }: RentCase) {
  if (!contractEnd) return { verdict: "unknown" as NoticeVerdict };
  const end = toDay(contractEnd);
  const lastDay = new Date((end - NOTICE_DAYS) * DAY_MS).toISOString().slice(0, 10);
  if (!toldOn) return { verdict: "unknown" as NoticeVerdict, lastDay };
  const days = end - toDay(toldOn);
  return { verdict: (days >= NOTICE_DAYS ? "on-time" : "late") as NoticeVerdict, days, lastDay };
}

export function checkRent(rentCase: RentCase) {
  return { amount: checkAmount(rentCase), notice: checkNotice(rentCase) };
}

export type RentResult = ReturnType<typeof checkRent>;

export const aed = (amount: number) => `AED ${Math.round(amount).toLocaleString("en-US")}`;
export const pct = (value: number) => `${Number(value.toFixed(1))}%`;
export const longDate = (date: string, locale = "en-GB") =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`)
  );
