"use client";

import { useMemo, useState } from "react";
import {
  cardContentVariants,
  pageContainerVariants,
  pageDescriptionVariants,
  pageHeaderVariants,
  pageTitleVariants,
} from "@/src/styles";
import {
  recurringBillItems,
  recurringBillsSummary,
} from "./data/recurring-bills";
import { DashboardCard } from "./components/dashboard-card";
import { RecurringBillList } from "./components/recurring-bill-list";
import { RecurringBillsOverviewSection } from "./components/recurring-bills-overview-section";
import { RecurringBillsStats } from "./components/recurring-bills-stats";
import { RecurringBillsToolbar } from "./components/recurring-bills-toolbar";
import { SectionHeader } from "./components/section-header";
import {
  filterRecurringBills,
  sortRecurringBills,
  type RecurringBillFilter,
  type RecurringBillSort,
} from "./lib/recurring-bill-utils";

export function RecurringBillsPage() {
  const [sort, setSort] = useState<RecurringBillSort>("due-date");
  const [filter, setFilter] = useState<RecurringBillFilter>("all");

  const visibleBills = useMemo(() => {
    const filtered = filterRecurringBills(recurringBillItems, filter);
    return sortRecurringBills(filtered, sort);
  }, [filter, sort]);

  return (
    <div className={pageContainerVariants()}>
      <div className={pageHeaderVariants()}>
        <h1 className={pageTitleVariants()}>Recurring Bills</h1>
        <p className={pageDescriptionVariants()}>
          Keep track of paid, upcoming, and due-soon subscriptions and bills.
        </p>
      </div>

      <RecurringBillsStats
        paidTotal={recurringBillsSummary.paidTotal}
        upcomingTotal={recurringBillsSummary.upcomingTotal}
        dueSoonTotal={recurringBillsSummary.dueSoonTotal}
      />

      <DashboardCard>
        <SectionHeader title="Bills Overview" />
        <RecurringBillsOverviewSection />
      </DashboardCard>

      <DashboardCard>
        <SectionHeader title="All Bills" />

        <RecurringBillsToolbar
          sort={sort}
          filter={filter}
          onSortChange={setSort}
          onFilterChange={setFilter}
        />

        <div className={cardContentVariants()}>
          <RecurringBillList bills={visibleBills} />
        </div>
      </DashboardCard>
    </div>
  );
}
