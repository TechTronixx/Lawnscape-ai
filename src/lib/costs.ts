/**
 * Upfront costs, worked out from the official fee lists in worker/facts.ts.
 * Plain arithmetic, no AI.
 */
export type Stage = "ready" | "off-plan";
export type Loan = "none" | "first-home" | "investment";

export interface Purchase {
  price: number;
  stage: Stage;
  loan: Loan;
  /** The official fee is split 2% and 2%, but contracts often move all of it to the buyer. */
  payAllRegistration: boolean;
}

export interface CostLine {
  label: string;
  amount: number;
}

const VAT = 0.05;

/** The most a bank may lend an expatriate, as a share of the price. */
export function maxLoanShare({ price, stage, loan }: Purchase): number {
  if (loan === "none") return 0;
  if (stage === "off-plan") return 0.5;
  if (loan === "investment") return 0.6;
  return price <= 5_000_000 ? 0.8 : 0.7;
}

export function costsFor(purchase: Purchase) {
  const { price, stage, loan, payAllRegistration } = purchase;
  const share = payAllRegistration ? 0.04 : 0.02;
  const lines: CostLine[] = [
    { label: `Registration fee (${share * 100}%)`, amount: price * share },
    { label: "Knowledge and innovation fees", amount: 20 },
  ];
  if (stage === "ready") {
    const partner = price >= 500_000 ? 4000 : 2000;
    lines.push(
      { label: "Title deed", amount: 250 },
      { label: "Villas and apartments fee", amount: 250 },
      { label: "Service partner fee with 5% VAT", amount: partner * (1 + VAT) }
    );
  }

  const maxLoan = Math.round(price * maxLoanShare(purchase));
  if (loan !== "none") {
    lines.push({ label: "Mortgage registration (0.25% of the largest loan)", amount: maxLoan * 0.0025 });
  }

  const fees = lines.reduce((sum, line) => sum + line.amount, 0);
  return { lines, fees, maxLoan, deposit: price - maxLoan, cashNeeded: price - maxLoan + fees };
}

export const aed = (amount: number) => `AED ${Math.round(amount).toLocaleString("en-US")}`;
