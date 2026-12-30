import { useState, type FormEvent } from "react";
import { askGuide, type Exchange } from "../../lib/ask";
import { BUTTON, CARD, CHIP, INPUT } from "../ui/form";

const SUGGESTIONS = [
  "Can my landlord make me leave?",
  "What if we can't agree on the rent?",
  "How do I get my deposit back?",
  "Who pays for repairs?",
  "Can I change the garden?",
];

/** Free questions about renting, answered only from the checked facts in worker/facts.ts. */
export function RentQuestions() {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState("");
  const [error, setError] = useState("");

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

  return (
    <div className={`${CARD} space-y-6`}>
      <div className="space-y-2">
        <h2 className="text-2xl font-display font-medium text-primary">Ask about renting in Dubai</h2>
        <p className="text-sm text-zinc-600">
          Answers come only from official pages we've checked, with links. If there's no source, it says so.
        </p>
      </div>
      <div className="space-y-6 empty:hidden" aria-live="polite">
        {exchanges.map((exchange, index) => (
          <div key={index} className="space-y-2 max-w-3xl">
            <p className="font-display font-medium text-primary">{exchange.question}</p>
            {exchange.status === "exact" && (
              <p className="text-xs text-zinc-500">
                Shown word for word from our checked notes, because the AI's wording didn't match them.
              </p>
            )}
            <p className="text-zinc-700 whitespace-pre-line">{exchange.answer}</p>
            {exchange.sources.length > 0 && (
              <ul className="flex flex-wrap gap-x-4 text-xs">
                {exchange.sources.map((source) => (
                  <li key={source.title}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block py-1.5 text-primary underline underline-offset-2"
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
            <button key={suggestion} type="button" onClick={() => void submit(suggestion)} className={CHIP}>
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          aria-label="Your question about renting in Dubai"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={300}
          placeholder="Ask about notice, deposits, repairs..."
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
  );
}
