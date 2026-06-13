import { formatCurrency } from "../data/overview";
import { overviewBudgets } from "../data/budgets";
import {
  amountTextVariants,
  budgetsOverviewChartVariants,
  budgetsOverviewLayoutVariants,
  budgetsOverviewLegendVariants,
  categoryBarVariants,
  labelTextVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import { BudgetDonutChart } from "./budget-donut-chart";

export function BudgetOverviewSection() {
  return (
    <div className={budgetsOverviewLayoutVariants()}>
      <BudgetDonutChart
        spent={overviewBudgets.spent}
        limit={overviewBudgets.limit}
        categories={overviewBudgets.categories}
        className={budgetsOverviewChartVariants()}
        innerRadius={78}
        outerRadius={108}
      />

      <div className={budgetsOverviewLegendVariants()}>
        {overviewBudgets.categories.map((category) => {
          const share = Math.round(
            (category.amount / overviewBudgets.limit) * 100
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
                  {share}% of total budget
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
