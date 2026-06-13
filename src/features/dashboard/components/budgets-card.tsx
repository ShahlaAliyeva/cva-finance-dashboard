"use client";

import {
  budgetsChartVariants,
  budgetsLayoutVariants,
  budgetsLegendVariants,
} from "@/src/styles";
import { budgets } from "../data/overview";
import { BudgetDonutChart } from "./budget-donut-chart";
import { CategoryRow } from "./category-row";
import { DashboardCard } from "./dashboard-card";
import { SectionHeader } from "./section-header";

export function BudgetsCard() {
  return (
    <DashboardCard className="self-start">
      <SectionHeader title="Budgets" actionHref="/dashboard/budgets" />

      <div className={budgetsLayoutVariants()}>
        <BudgetDonutChart
          spent={budgets.spent}
          limit={budgets.limit}
          categories={budgets.categories}
          className={budgetsChartVariants()}
        />

        <div className={budgetsLegendVariants()}>
          {budgets.categories.map((category) => (
            <CategoryRow
              key={category.name}
              label={category.name}
              amount={category.amount}
              theme={category.theme}
            />
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}
