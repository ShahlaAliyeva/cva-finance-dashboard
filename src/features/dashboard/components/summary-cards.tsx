import { formatCurrency, summary } from "../data/overview";
import {
  amountTextVariants,
  labelTextVariants,
  summaryCardVariants,
  summaryGridVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";

export function SummaryCards() {
  return (
    <div className={summaryGridVariants()}>
      <article className={summaryCardVariants({ variant: "dark" })}>
        <p className={labelTextVariants({ tone: "inverse" })}>Current Balance</p>
        <p className={cn(amountTextVariants({ size: "display", tone: "inverse" }), "mt-2")}>
          {formatCurrency(summary.balance)}
        </p>
      </article>

      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Income</p>
        <p className={cn(amountTextVariants({ size: "display" }), "mt-2")}>
          {formatCurrency(summary.income)}
        </p>
      </article>

      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Expenses</p>
        <p className={cn(amountTextVariants({ size: "display" }), "mt-2")}>
          {formatCurrency(summary.expenses)}
        </p>
      </article>
    </div>
  );
}
