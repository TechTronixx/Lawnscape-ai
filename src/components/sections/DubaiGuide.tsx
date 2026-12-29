import { useState, type FormEvent } from "react";
import { askGuide, type Exchange } from "../../lib/ask";
import type { Purchase } from "../../lib/costs";
import { Brief, type Design } from "./Brief";

const SUGGESTIONS = [
  "Can I buy if I live outside the UAE?",
  "What fees will I pay?",
  "Is my money safe off-plan?",
  "Can I get a golden visa?",
  "Do I need permission to change the garden?",
];

const INPUT =
  "w-full rounded-xl border border-primary/20 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary";
const BUTTON =
  "bg-primary text-white px-6 py-3 rounded-full font-display hover:bg-[#3A4A38] transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

export function DubaiGuide({ design }: { design?: Design }) {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState("");
  const [error, setError] = useState("");
  const [purchase, setPurchase] = useState<Purchase>({
    price: 2_000_000,
    stage: "ready",
    loan: "none",
    payAllRegistration: true,
  });

  const submit = async (text: string) => {
    const asked = text.trim();
    if (!asked || asking) return;
    setAsking(asked);
    setQuestion("");
    setError("");
    const result = await askGuide(asked, exchanges);
    if ("error" in result) {
      setError(result.error);
      setQuestion(asked);
    } else {
      setExchanges((previous) => [...previous, { question: asked, ...result.answer }]);
    }
    setAsking("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void submit(question);
  };

  const change = (part: Partial<Purchase>) => setPurchase((previous) => ({ ...previous, ...part }));

  return (
    <section id="dubai-guide" className="max-w-[1100px] mx-auto w-full pt-16 space-y-8 scroll-mt-16">
      <div className="space-y-3">
        <h2 className="text-4xl font-display font-medium text-primary">Buying in Dubai</h2>
        <p className="text-zinc-600 max-w-2xl">
          Ask how buying works. Answers come only from official pages we've checked, with links. If
          the guide has no source, it says so.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-black/5 p-6 md:p-8 space-y-6">
        <div className="space-y-6" aria-live="polite">
          {exchanges.map((exchange, index) => (
            <div key={index} className="space-y-2">
              <p className="font-display font-medium text-primary">{exchange.question}</p>
              {exchange.status === "exact" && (
                <p className="text-xs text-zinc-500">
                  Shown word for word from our checked notes, because the AI's wording didn't match them.
                </p>
              )}
              <p className="text-zinc-700 whitespace-pre-line">{exchange.answer}</p>
              {exchange.sources.length > 0 && (
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  {exchange.sources.map((source) => (
                    <li key={source.title}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary underline underline-offset-2"
                      >
                        {source.source}: {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {asking && (
            <div className="space-y-2">
              <p className="font-display font-medium text-primary">{asking}</p>
              <p className="text-zinc-500 animate-pulse motion-reduce:animate-none">Checking the sources...</p>
            </div>
          )}
        </div>

        {exchanges.length === 0 && !asking && (
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => void submit(suggestion)}
                className="px-4 py-2 rounded-full border border-primary/20 text-sm hover:bg-primary hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            aria-label="Your question about buying in Dubai"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            maxLength={300}
            placeholder="Ask about fees, visas, mortgages..."
            className={INPUT}
          />
          <button type="submit" disabled={!question.trim() || !!asking} className={BUTTON}>
            Ask
          </button>
        </form>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-black/5 p-6 md:p-8 space-y-6">
        <h3 className="text-2xl font-display font-medium text-primary">Work out the costs</h3>
        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          <label className="space-y-1">
            <span>Price in AED</span>
            <input
              type="number"
              min={0}
              step={50_000}
              value={purchase.price || ""}
              onChange={(event) => change({ price: Math.max(0, Number(event.target.value)) })}
              className={INPUT}
            />
          </label>
          <label className="space-y-1">
            <span>Type of home</span>
            <select
              value={purchase.stage}
              onChange={(event) => change({ stage: event.target.value as Purchase["stage"] })}
              className={INPUT}
            >
              <option value="ready">Ready to move in</option>
              <option value="off-plan">Off-plan</option>
            </select>
          </label>
          <label className="space-y-1">
            <span>Paying with</span>
            <select
              value={purchase.loan}
              onChange={(event) => change({ loan: event.target.value as Purchase["loan"] })}
              className={INPUT}
            >
              <option value="none">Cash</option>
              <option value="first-home">Mortgage, first home</option>
              <option value="investment">Mortgage, second home or investment</option>
            </select>
          </label>
        </div>
        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={purchase.payAllRegistration}
            onChange={(event) => change({ payAllRegistration: event.target.checked })}
            className="accent-primary w-4 h-4"
          />
          I'm paying the full 4% registration fee, including the seller's 2%
        </label>
      </div>

      {purchase.price > 0 && <Brief design={design} purchase={purchase} exchanges={exchanges} />}
    </section>
  );
}
