"use client";

import { useMemo, useState } from "react";
import {
  cardContentVariants,
  pageContainerVariants,
  pageDescriptionVariants,
  pageHeaderVariants,
  pageTitleVariants,
} from "@/src/styles";
import { potItems, potsSummary } from "./data/pots";
import { DashboardCard } from "./components/dashboard-card";
import { PotList } from "./components/pot-list";
import { PotOverviewSection } from "./components/pot-overview-section";
import { PotsStats } from "./components/pots-stats";
import { PotsToolbar } from "./components/pots-toolbar";
import { SectionHeader } from "./components/section-header";
import {
  filterPots,
  getPotTotalsRemaining,
  sortPots,
  type PotFilter,
  type PotSort,
} from "./lib/pot-utils";

export function PotsPage() {
  const [sort, setSort] = useState<PotSort>("highest-saved");
  const [filter, setFilter] = useState<PotFilter>("all");

  const visiblePots = useMemo(() => {
    const filtered = filterPots(potItems, filter);
    return sortPots(filtered, sort);
  }, [filter, sort]);

  const remaining = getPotTotalsRemaining(
    potsSummary.totalSaved,
    potsSummary.totalTarget
  );

  return (
    <div className={pageContainerVariants()}>
      <div className={pageHeaderVariants()}>
        <h1 className={pageTitleVariants()}>Pots</h1>
        <p className={pageDescriptionVariants()}>
          Manage your savings goals and track progress toward each target.
        </p>
      </div>

      <PotsStats
        totalSaved={potsSummary.totalSaved}
        totalTarget={potsSummary.totalTarget}
        remaining={remaining}
      />

      <DashboardCard>
        <SectionHeader title="Savings Overview" />
        <PotOverviewSection />
      </DashboardCard>

      <DashboardCard>
        <SectionHeader title="Your Pots" />

        <PotsToolbar
          sort={sort}
          filter={filter}
          onSortChange={setSort}
          onFilterChange={setFilter}
        />

        <div className={cardContentVariants()}>
          <PotList pots={visiblePots} />
        </div>
      </DashboardCard>
    </div>
  );
}
