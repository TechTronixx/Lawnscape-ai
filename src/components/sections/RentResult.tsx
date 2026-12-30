import { useState, type ReactNode } from "react";
import { FACTS } from "../../../worker/facts";
import { aed, checkRent, longDate, pct, type RentCase, type RentResult as Result } from "../../lib/rent";
import { replyFor, type Language } from "../../lib/reply";
import { BUTTON, CARD } from "../ui/form";

function headline({ amount, notice }: Result): { text: string; tone: "good" | "bad" | "open" } {
  if (amount.verdict === "no-increase") return { text: "There's no increase to check", tone: "good" };
  const tooHigh = amount.verdict === "too-high";
  const late = notice.verdict === "late";
  if (tooHigh && late) return { text: "Too high, and told too late", tone: "bad" };
  if (tooHigh) return { text: "This increase looks too high", tone: "bad" };
  if (late) return { text: "The notice looks too late", tone: "bad" };
  if (amount.verdict === "allowed") return { text: "This increase looks allowed", tone: "good" };
  return { text: "Check the index to be sure", tone: "open" };
}

function amountText({ index, current, asked }: RentCase, { amount }: Result): string {
  const { verdict, percent, below, cap, highestRent } = amount;
  if (verdict === "no-increase") return `${aed(asked)} isn't more than the ${aed(current)} you pay now.`;
  const asks = `They're asking for ${pct(percent)} more.`;
  if (verdict === "unknown") {
    return `${asks} That can only be allowed if the official average for similar homes is about ${aed(amount.averageNeeded!)} or more. Check the index to find out.`;
  }
  if (verdict === "borderline") {
    return `${asks} Your rent is ${pct(below!)} below the average, and the decree doesn't say which limit applies there. Up to ${aed(highestRent!)} is clearly fine. Ask the Dubai Land Department about anything above that.`;
  }
  const position =
    index.kind === "average"
      ? below! > 0
        ? ` Your rent is ${pct(below!)} below the average.`
        : " Your rent isn't below the average."
      : "";
  const limit =
    index.kind === "unknown"
      ? `No increase at renewal can be more than ${pct(cap!)}, so never above ${aed(highestRent!)}. Your limit may be lower.`
      : cap === 0
        ? `No increase is allowed, so the rent stays at ${aed(current)}.`
        : `The limit is ${pct(cap!)}, so up to ${aed(highestRent!)}.`;
  return `${asks}${position} ${limit}`;
}

function noticeText({ notice }: Result): string {
  if (!notice.lastDay) return "Add the day your contract ends to check the notice.";
  const last = `The last day to tell you was ${longDate(notice.lastDay)}.`;
  if (notice.verdict === "unknown") {
    return `A change must reach you by ${longDate(notice.lastDay)}, 90 days before the contract ends.`;
  }
  if (notice.verdict === "on-time") return `You were told ${notice.days} days before the contract ends. The rule is 90 or more.`;
  const told =
    notice.days! < 0 ? "You were told after the contract ended." : `You were told ${notice.days} days before the contract ends, not 90.`;
  return `${told} ${last} Check that your contract doesn't set a shorter notice.`;
}

function Rule({ title, factId, children }: { title: string; factId: string; children: ReactNode }) {
  const fact = FACTS.find(({ id }) => id === factId)!;
  return (
    <div className="space-y-1.5 border-t border-black/5 pt-5 first:border-0 first:pt-0">
      <h3 className="font-display font-medium text-primary text-lg">{title}</h3>
      <p className="text-zinc-700 leading-relaxed">{children}</p>
      <a href={fact.url} target="_blank" rel="noreferrer" className="inline-block py-1 text-xs text-primary underline underline-offset-2">
        {fact.source}
      </a>
    </div>
  );
}

const TONES = { good: "bg-primary text-white", bad: "bg-[#8A3324] text-white", open: "bg-[#EAEAE5] text-zinc-900" };

export function RentResult({ rentCase }: { rentCase: RentCase | null }) {
  const [language, setLanguage] = useState<Language>("en");
  const [copied, setCopied] = useState("");

  if (!rentCase) {
    return (
      <div className={`${CARD} text-zinc-500`}>
        <h2 className="text-2xl font-display font-medium text-primary mb-3">Your result</h2>
        <p>Add your rent now and the new rent asked. The result shows up here as you type.</p>
      </div>
    );
  }

  const result = checkRent(rentCase);
  const { text, tone } = headline(result);
  const reply = replyFor(rentCase, result, language);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reply);
      setCopied(reply);
    } catch {
      // Copying is blocked in some in-app browsers. The text can still be selected.
      setCopied("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-black/5 overflow-hidden" aria-live="polite">
        <div className={`p-6 md:p-8 transition-colors duration-200 ${TONES[tone]}`}>
          <p className="text-xs font-mono uppercase tracking-widest opacity-80 mb-3">Your result</p>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-pretty">{text}</h2>
        </div>
        <div className="p-6 md:p-8 space-y-5">
          <Rule title="The amount" factId="rent-cap">
            {amountText(rentCase, result)}
          </Rule>
          {result.amount.verdict !== "no-increase" && (
            <Rule title="The notice" factId="notice-period">
              {noticeText(result)}
            </Rule>
          )}
        </div>
      </div>

      {result.amount.verdict !== "no-increase" && (
        <div className={`${CARD} space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-display font-medium text-primary">Your reply</h2>
            <div className="flex rounded-full border border-primary/20 p-1" role="group" aria-label="Reply language">
              {(["en", "ar"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setLanguage(option)}
                  aria-pressed={language === option}
                  className={`min-h-10 px-4 rounded-full text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    language === option ? "bg-primary text-white" : "text-zinc-600 hover:text-primary"
                  }`}
                >
                  {option === "en" ? "English" : "العربية"}
                </button>
              ))}
            </div>
          </div>
          <p
            id="rent-reply"
            lang={language}
            dir={language === "ar" ? "rtl" : "ltr"}
            className="whitespace-pre-line rounded-2xl bg-[#F4F4F0] p-5 text-zinc-800 leading-relaxed select-text wrap-break-word"
          >
            {reply}
          </p>
          <button type="button" onClick={copy} className={BUTTON}>
            {copied === reply ? "Copied" : "Copy the reply"}
          </button>
          <p className="text-xs text-zinc-500">
            Read it before you send it. The law asks for formal notices by notary, registered mail or hand, so keep proof
            of anything important.
          </p>
        </div>
      )}
    </div>
  );
}
