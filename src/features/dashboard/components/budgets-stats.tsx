import { formatCurrency } from "../data/overview";
import {
  amountTextVariants,
  budgetsStatsGridVariants,
  labelTextVariants,
  summaryCardVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";

interface BudgetsStatsProps {
  limit: number;
  spent: number;
  remaining: number;
}

export function BudgetsStats({ limit, spent, remaining }: BudgetsStatsProps) {
  return (
    <div className={budgetsStatsGridVariants()}>
      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Total Budget</p>
        <p className={cn(amountTextVariants({ size: "display" }), "mt-2")}>
          {formatCurrency(limit)}
        </p>
      </article>

      <article className={summaryCardVariants({ variant: "dark" })}>
        <p className={labelTextVariants({ tone: "inverse" })}>Total Spent</p>
        <p
          className={cn(
            amountTextVariants({ size: "display", tone: "inverse" }),
            "mt-2"
          )}
        >
          {formatCurrency(spent)}
        </p>
      </article>

      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Remaining</p>
        <p
          className={cn(
            amountTextVariants({ size: "display", tone: "positive" }),
            "mt-2"
          )}
        >
          {formatCurrency(remaining)}
        </p>
      </article>
    </div>
  );
}
