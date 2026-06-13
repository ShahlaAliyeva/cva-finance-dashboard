"use client";

import { useMemo, useState } from "react";
import {
  cardContentVariants,
  pageContainerVariants,
  pageDescriptionVariants,
  pageHeaderVariants,
  pageTitleVariants,
} from "@/src/styles";
import { budgetCategories, budgetSummary } from "./data/budgets";
import { DashboardCard } from "./components/dashboard-card";
import { BudgetCategoryList } from "./components/budget-category-list";
import { BudgetOverviewSection } from "./components/budget-overview-section";
import { BudgetsStats } from "./components/budgets-stats";
import { BudgetsToolbar } from "./components/budgets-toolbar";
import { SectionHeader } from "./components/section-header";
import {
  filterBudgetCategories,
  getBudgetRemaining,
  sortBudgetCategories,
  type BudgetFilter,
  type BudgetSort,
} from "./lib/budget-utils";

export function BudgetsPage() {
  const [sort, setSort] = useState<BudgetSort>("highest-spent");
  const [filter, setFilter] = useState<BudgetFilter>("all");

  const visibleCategories = useMemo(() => {
    const filtered = filterBudgetCategories(budgetCategories, filter);
    return sortBudgetCategories(filtered, sort);
  }, [filter, sort]);

  const remaining = getBudgetRemaining(budgetSummary.spent, budgetSummary.limit);

  return (
    <div className={pageContainerVariants()}>
      <div className={pageHeaderVariants()}>
        <h1 className={pageTitleVariants()}>Budgets</h1>
        <p className={pageDescriptionVariants()}>
          Track spending limits and see how much room you have left in each
          category.
        </p>
      </div>

      <BudgetsStats
        limit={budgetSummary.limit}
        spent={budgetSummary.spent}
        remaining={remaining}
      />

      <DashboardCard>
        <SectionHeader title="Spending Overview" />
        <BudgetOverviewSection />
      </DashboardCard>

      <DashboardCard>
        <SectionHeader title="Budget Categories" />

        <BudgetsToolbar
          sort={sort}
          filter={filter}
          onSortChange={setSort}
          onFilterChange={setFilter}
        />

        <div className={cardContentVariants()}>
          <BudgetCategoryList categories={visibleCategories} />
        </div>
      </DashboardCard>
    </div>
  );
}
