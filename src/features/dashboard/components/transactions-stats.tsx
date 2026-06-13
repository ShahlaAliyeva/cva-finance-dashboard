import { formatCurrency } from "../data/overview";
import {
  amountTextVariants,
  labelTextVariants,
  statsGridVariants,
  summaryCardVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";

interface TransactionsStatsProps {
  income: number;
  expense: number;
}

export function TransactionsStats({ income, expense }: TransactionsStatsProps) {
  return (
    <div className={statsGridVariants()}>
      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Total Income</p>
        <p className={cn(amountTextVariants({ size: "display", tone: "positive" }), "mt-2")}>
          +{formatCurrency(income)}
        </p>
      </article>

      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Total Expenses</p>
        <p className={cn(amountTextVariants({ size: "display" }), "mt-2")}>
          -{formatCurrency(expense)}
        </p>
      </article>
    </div>
  );
}
