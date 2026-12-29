import { CHECKED_ON } from "../../../worker/api";
import type { Exchange } from "../../lib/ask";
import { aed, costsFor, type Purchase } from "../../lib/costs";

export interface Design {
  before: string;
  after: string;
  style: string;
}

interface BriefProps {
  design?: Design;
  purchase: Purchase;
  exchanges: Exchange[];
}

/** Keeps the brief to one page. */
const MAX_ANSWERS = 3;

const nextSteps = ({ stage, loan, price }: Purchase) => [
  "Check that your agent is registered with RERA.",
  stage === "off-plan"
    ? "Check the project's RERA registration, escrow account and completion date before signing."
    : "Look up the community's yearly service charge in the DLD index.",
  loan === "none"
    ? "Get the split of the 4% registration fee in writing."
    : "Ask your bank for its own limit, above all if you live outside the UAE.",
  ...(price >= 2_000_000
    ? ["If you want a golden visa, ask GDRFA Dubai whether this purchase qualifies."]
    : []),
  "Ask the community for its garden rules before hiring anyone.",
];

export function Brief({ design, purchase, exchanges }: BriefProps) {
  const costs = costsFor(purchase);
  const answers = exchanges.filter((e) => e.status !== "not-covered").slice(-MAX_ANSWERS);

  return (
    <article
      id="brief"
      className="bg-white rounded-3xl border border-black/5 shadow-sm p-6 md:p-10 space-y-6 print:space-y-3"
    >
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-display font-medium text-primary">Your Villa Brief</h3>
          <p className="text-sm text-zinc-500 mt-2">
            {aed(purchase.price)}, {purchase.stage === "ready" ? "ready home" : "off-plan"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print bg-primary text-white px-6 py-3 rounded-full font-display hover:bg-[#3A4A38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Print or Save as PDF
        </button>
      </header>

      {design && (
        <section className="space-y-2">
          <div className="grid grid-cols-2 gap-3">
            <img src={design.before} alt="Original photo" className="w-full aspect-3/2 object-cover rounded-lg" />
            <img src={design.after} alt="AI garden concept" className="w-full aspect-3/2 object-cover rounded-lg" />
          </div>
          <p className="text-xs text-zinc-500 line-clamp-2">
            AI concept, not a building plan. Garden idea: {design.style}
          </p>
        </section>
      )}

      <div className="grid md:grid-cols-2 print:grid-cols-2 gap-8 print:gap-5">
        <section className="space-y-3 print:space-y-1">
          <h4 className="text-lg print:text-sm font-display font-medium text-primary">Money needed upfront</h4>
          <table className="w-full text-sm print:text-[10px]">
            <tbody>
              <tr>
                <td className="py-1">
                  {purchase.loan === "none" ? "Home price" : "Smallest deposit"}
                </td>
                <td className="py-1 text-right tabular-nums whitespace-nowrap">{aed(costs.deposit)}</td>
              </tr>
              {costs.lines.map((line) => (
                <tr key={line.label}>
                  <td className="py-1 pr-4">{line.label}</td>
                  <td className="py-1 text-right tabular-nums whitespace-nowrap">{aed(line.amount)}</td>
                </tr>
              ))}
              <tr className="border-t border-black/10 font-medium">
                <td className="py-2">Total</td>
                <td className="py-2 text-right tabular-nums whitespace-nowrap">{aed(costs.cashNeeded)}</td>
              </tr>
            </tbody>
          </table>
          <p className="text-xs print:text-[9px] text-zinc-500">
            Estimate from official fee lists. It leaves out the agent's commission, bank charges and
            moving costs{purchase.stage === "off-plan" && ". You pay an off-plan price in stages, not all at once"}
            .
            {purchase.loan !== "none" &&
              ` Assumes the largest loan the Central Bank allows expatriates, ${aed(costs.maxLoan)}. Banks can lend less, and may add a service partner fee for the mortgage.`}
          </p>
        </section>

        <section className="space-y-3 print:space-y-1">
          <h4 className="text-lg print:text-sm font-display font-medium text-primary">Before you sign</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm print:text-[10px]">
            {nextSteps(purchase).map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </section>
      </div>

      {answers.length > 0 && (
        <section className="space-y-3 print:space-y-2">
          <h4 className="text-lg print:text-sm font-display font-medium text-primary">What you asked</h4>
          {answers.map((exchange, index) => (
            <div key={index} className="text-sm print:text-[10px]">
              <p className="font-medium">{exchange.question}</p>
              <p className="text-zinc-600 whitespace-pre-line">{exchange.answer}</p>
              <p className="text-xs print:text-[9px] text-zinc-500">
                Source: {[...new Set(exchange.sources.map((source) => source.source))].join(", ")}
              </p>
            </div>
          ))}
        </section>
      )}

      <footer className="text-xs print:text-[9px] text-zinc-500 border-t border-black/10 pt-4 print:pt-2">
        General information, not legal, tax or investment advice. Sources checked on{" "}
        {CHECKED_ON}. Rules and fees change, so confirm them before you pay.
      </footer>
    </article>
  );
}
