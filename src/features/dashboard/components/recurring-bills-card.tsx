import { recurringBills } from "../data/overview";
import { DashboardCard } from "./dashboard-card";
import { RecurringBillSummaryRows } from "./recurring-bill-summary-rows";
import { SectionHeader } from "./section-header";

export function RecurringBillsCard() {
  return (
    <DashboardCard>
      <SectionHeader
        title="Recurring Bills"
        actionHref="/dashboard/recurring-bills"
      />

      <RecurringBillSummaryRows items={recurringBills} />
    </DashboardCard>
  );
}
