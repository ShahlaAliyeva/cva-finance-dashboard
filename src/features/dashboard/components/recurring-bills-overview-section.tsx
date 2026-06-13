import { formatCurrency } from "../data/overview";
import {
  overviewBillChartCategories,
  recurringBillsSummary,
} from "../data/recurring-bills";
import {
  amountTextVariants,
  categoryBarVariants,
  labelTextVariants,
  recurringBillsOverviewChartVariants,
  recurringBillsOverviewLayoutVariants,
  recurringBillsOverviewLegendVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import { RecurringBillDonutChart } from "./recurring-bill-donut-chart";

export function RecurringBillsOverviewSection() {
  return (
    <div className={recurringBillsOverviewLayoutVariants()}>
      <RecurringBillDonutChart
        total={recurringBillsSummary.monthlyTotal}
        categories={overviewBillChartCategories}
        className={recurringBillsOverviewChartVariants()}
        innerRadius={78}
        outerRadius={108}
      />

      <div className={recurringBillsOverviewLegendVariants()}>
        {overviewBillChartCategories.map((category) => {
          const share = Math.round(
            (category.amount / recurringBillsSummary.monthlyTotal) * 100
          );

          return (
            <div key={category.name} className="flex gap-4">
              <span
                className={categoryBarVariants({ theme: category.theme })}
                style={{ minHeight: "2.75rem" }}
              />
              <div className="min-w-0 flex-1">
                <p className={labelTextVariants({ size: "xs" })}>
                  {category.name}
                </p>
                <p className={cn(amountTextVariants(), "mt-2 leading-none")}>
                  {formatCurrency(category.amount)}
                </p>
                <p className={cn(labelTextVariants({ size: "xs" }), "mt-1")}>
                  {share}% of monthly total
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
