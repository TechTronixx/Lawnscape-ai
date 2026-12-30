import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { CHECKED_ON } from "../../../worker/api";
import { readMessage } from "../../lib/message";
import { type IndexResult, type RentCase } from "../../lib/rent";
import { BUTTON, CARD, CHIP, INPUT } from "../ui/form";
import { RentQuestions } from "./RentQuestions";
import { RentResult } from "./RentResult";

const INDEX_URL = "https://dubailand.gov.ae/en/eservices/rental-index-overview/rental-index/";
const MAX_RENT = 100_000_000;

interface Fields {
  current: string;
  asked: string;
  contractEnd: string;
  toldOn: string;
  indexKind: IndexResult["kind"];
  indexValue: string;
}

const EMPTY: Fields = { current: "", asked: "", contractEnd: "", toldOn: "", indexKind: "unknown", indexValue: "" };

const dayFromNow = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);

const example = (): Fields => ({
  current: "85000",
  asked: "102000",
  contractEnd: dayFromNow(60),
  toldOn: dayFromNow(0),
  indexKind: "percent",
  indexValue: "5",
});

const amountOf = (text: string) => {
  const value = Number(text.replace(/[,\s]/g, ""));
  return Number.isFinite(value) && value > 0 && value <= MAX_RENT ? value : null;
};

/** The case to check, or null while something needed is missing. */
function toCase(fields: Fields): RentCase | null {
  const current = amountOf(fields.current);
  const asked = amountOf(fields.asked);
  if (!current || !asked) return null;
  const value = fields.indexValue.trim() === "0" ? 0 : amountOf(fields.indexValue);
  const usable = value !== null && (fields.indexKind === "average" ? value > 0 : value <= 100);
  const index: IndexResult =
    fields.indexKind === "unknown" || !usable ? { kind: "unknown" } : { kind: fields.indexKind, value };
  return { current, asked, contractEnd: fields.contractEnd, toldOn: fields.toldOn, index };
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="block text-zinc-800">{label}</span>
      {children}
      {hint && <span className="block text-xs text-zinc-500">{hint}</span>}
    </label>
  );
}

export function RentCheck() {
  const [fields, setFields] = useState(EMPTY);
  const [message, setMessage] = useState("");
  const [reading, setReading] = useState(false);
  const [note, setNote] = useState<{ text: string; bad?: boolean } | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);

  const set = (part: Partial<Fields>) => setFields((previous) => ({ ...previous, ...part }));
  const rentCase = toCase(fields);

  const read = async (event: FormEvent) => {
    event.preventDefault();
    if (!message.trim() || reading) return;
    setReading(true);
    setNote(null);
    const result = await readMessage(message.trim());
    setReading(false);
    if ("error" in result) {
      setNote({ text: result.error, bad: true });
      return;
    }
    const { currentRent, newRent, percent, contractEnd, sentOn } = result.details;
    const current = currentRent ?? amountOf(fields.current);
    const asked = newRent ?? (current && percent ? Math.round(current * (1 + percent / 100)) : null);
    const found: Partial<Fields> = {
      ...(currentRent && { current: String(currentRent) }),
      ...(asked && { asked: String(asked) }),
      ...(contractEnd && { contractEnd }),
      ...(sentOn && { toldOn: sentOn }),
    };
    set(found);
    const count = Object.keys(found).length;
    setNote(
      count > 0
        ? { text: `Filled in ${count} of 4 details. Check them below, because the AI can misread a message.` }
        : { text: "No rents or dates found in that message. Type the details below.", bad: true }
    );
  };

  return (
    <section id="rent-check" className="max-w-[1200px] mx-auto w-full pt-16 space-y-6 scroll-mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-2">
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-display font-medium text-primary">Is my rent increase allowed?</h1>
          <p className="text-zinc-600 max-w-2xl">
            For homes in Dubai. Check the amount and the notice against the official rules, then copy a reply to your
            landlord in English or Arabic.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFields(example());
            setNote(null);
            // On phones the result sits below the form, so bring it into view
            requestAnimationFrame(() => {
              if (window.innerWidth < 1024) resultRef.current?.scrollIntoView({ behavior: "smooth" });
            });
          }}
          className={CHIP}
        >
          Try an example
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start lg:grid-rows-[auto_1fr]">
        <div className="space-y-6">
          <form onSubmit={read} className={`${CARD} space-y-4`}>
            <Field
              label="Landlord's message (optional)"
              hint="Remove names, phone numbers and addresses first. The text goes to an AI to find the details, and this site doesn't save it."
            >
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                maxLength={1500}
                rows={4}
                placeholder="Paste it here to fill in the form"
                className={`${INPUT} resize-y`}
              />
            </Field>
            <button type="submit" disabled={!message.trim() || reading} className={BUTTON}>
              {reading ? "Reading..." : "Fill in the form"}
            </button>
            <p role="status" className={`text-sm empty:hidden ${note?.bad ? "text-red-600" : "text-primary"}`}>
              {note?.text}
            </p>
          </form>

          <div className={`${CARD} space-y-5`}>
            <h2 className="text-2xl font-display font-medium text-primary">Your contract</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Rent now, AED a year">
                <input
                  inputMode="numeric"
                  value={fields.current}
                  onChange={(event) => set({ current: event.target.value })}
                  placeholder="85,000"
                  className={INPUT}
                />
              </Field>
              <Field label="New rent asked, AED a year">
                <input
                  inputMode="numeric"
                  value={fields.asked}
                  onChange={(event) => set({ asked: event.target.value })}
                  placeholder="100,000"
                  className={INPUT}
                />
              </Field>
              <Field label="Contract ends on">
                <input
                  type="date"
                  value={fields.contractEnd}
                  onChange={(event) => set({ contractEnd: event.target.value })}
                  className={INPUT}
                />
              </Field>
              <Field label="Day you were told">
                <input
                  type="date"
                  value={fields.toldOn}
                  onChange={(event) => set({ toldOn: event.target.value })}
                  className={INPUT}
                />
              </Field>
            </div>

            <div className="space-y-4 border-t border-black/5 pt-5">
              <p className="text-sm text-zinc-600">
                <strong className="font-medium text-zinc-800">Official rental index.</strong>{" "}
                <a href={INDEX_URL} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">
                  Open the Dubai Land Department's page
                </a>
                , then enter your contract end date, property type, DEWA premise number and rent. It's free.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="What did it show?">
                  <select
                    value={fields.indexKind}
                    onChange={(event) =>
                      set({ indexKind: event.target.value as IndexResult["kind"], indexValue: "" })
                    }
                    className={INPUT}
                  >
                    <option value="unknown">I haven't checked yet</option>
                    <option value="percent">The increase allowed, in %</option>
                    <option value="average">The average rent, in AED</option>
                  </select>
                </Field>
                {fields.indexKind !== "unknown" && (
                  <Field label={fields.indexKind === "percent" ? "Increase allowed, %" : "Average rent, AED a year"}>
                    <input
                      inputMode="decimal"
                      value={fields.indexValue}
                      onChange={(event) => set({ indexValue: event.target.value })}
                      placeholder={fields.indexKind === "percent" ? "5" : "110,000"}
                      className={INPUT}
                    />
                  </Field>
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={resultRef} className="scroll-mt-28 lg:row-span-2">
          <RentResult rentCase={rentCase} />
        </div>

        <RentQuestions />
      </div>

      <p className="text-xs text-zinc-500 max-w-3xl">
        General information, not legal advice. Sources checked on {CHECKED_ON}. The official index doesn't cover the DIFC.
        Rules change, so confirm with the Dubai Land Department before you act.
      </p>
    </section>
  );
}
