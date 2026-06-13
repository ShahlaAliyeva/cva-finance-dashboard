import { formatCurrency } from "../data/overview";
import { potItems, potsSummary } from "../data/pots";
import {
  amountTextVariants,
  categoryBarVariants,
  labelTextVariants,
  potsOverviewChartVariants,
  potsOverviewLayoutVariants,
  potsOverviewLegendVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import { PotDonutChart } from "./pot-donut-chart";

const chartCategories = potItems.map((pot) => ({
  name: pot.name,
  amount: pot.saved,
  theme: pot.theme,
}));

export function PotOverviewSection() {
  return (
    <div className={potsOverviewLayoutVariants()}>
      <PotDonutChart
        saved={potsSummary.totalSaved}
        target={potsSummary.totalTarget}
        categories={chartCategories}
        className={potsOverviewChartVariants()}
        innerRadius={78}
        outerRadius={108}
      />

      <div className={potsOverviewLegendVariants()}>
        {potItems.map((pot) => {
          const share = Math.round(
            (pot.saved / potsSummary.totalSaved) * 100
          );

          return (
            <div key={pot.id} className="flex gap-4">
              <span
                className={categoryBarVariants({ theme: pot.theme })}
                style={{ minHeight: "2.75rem" }}
              />
              <div className="min-w-0 flex-1">
                <p className={labelTextVariants({ size: "xs" })}>{pot.name}</p>
                <p className={cn(amountTextVariants(), "mt-2 leading-none")}>
                  {formatCurrency(pot.saved)}
                </p>
                <p className={cn(labelTextVariants({ size: "xs" }), "mt-1")}>
                  {share}% of total saved
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
