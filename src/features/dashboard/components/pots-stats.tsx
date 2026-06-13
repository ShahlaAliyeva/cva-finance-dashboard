import { formatCurrency } from "../data/overview";
import {
  amountTextVariants,
  labelTextVariants,
  potsStatsGridVariants,
  summaryCardVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";

interface PotsStatsProps {
  totalSaved: number;
  totalTarget: number;
  remaining: number;
}

export function PotsStats({
  totalSaved,
  totalTarget,
  remaining,
}: PotsStatsProps) {
  return (
    <div className={potsStatsGridVariants()}>
      <article className={summaryCardVariants({ variant: "dark" })}>
        <p className={labelTextVariants({ tone: "inverse" })}>Total Saved</p>
        <p
          className={cn(
            amountTextVariants({ size: "display", tone: "inverse" }),
            "mt-2"
          )}
        >
          {formatCurrency(totalSaved)}
        </p>
      </article>

      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Total Target</p>
        <p className={cn(amountTextVariants({ size: "display" }), "mt-2")}>
          {formatCurrency(totalTarget)}
        </p>
      </article>

      <article className={summaryCardVariants({ variant: "light" })}>
        <p className={labelTextVariants()}>Remaining to Goals</p>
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
