import { formatCurrency } from "../data/overview";
import {
  amountTextVariants,
  labelTextVariants,
  recurringBillsStatsGridVariants,
  summaryCardVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";

interface RecurringBillsStatsProps {
  paidTotal: number;
  upcomingTotal: number;
  dueSoonTotal: number;
}

export function RecurringBillsStats({
  paidTotal,
  upcomingTotal,
  dueSoonTotal,
}: RecurringBillsStatsProps) {
  return (
    <div className={recurringBillsStatsGridVariants()}>
      <article className={summaryCardVariants({ variant: "dark" })}>
        <p className={labelTextVariants({ tone: "inverse" })}>Paid Bills</p>
        <p
          className={cn(
            amountTextVariants({ size: "display", tone: "inverse" }),
            "mt-2"
          )}
        >
          {formatCurrency(paidTotal)}
        </p>
      </article>

      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Total Upcoming</p>
        <p className={cn(amountTextVariants({ size: "display" }), "mt-2")}>
          {formatCurrency(upcomingTotal)}
        </p>
      </article>

      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Due Soon</p>
        <p className={cn(amountTextVariants({ size: "display" }), "mt-2")}>
          {formatCurrency(dueSoonTotal)}
        </p>
      </article>
    </div>
  );
}
