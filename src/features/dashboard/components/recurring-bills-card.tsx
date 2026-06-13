import {
  formatCurrency,
  recurringBills,
} from "../data/overview";
import {
  billListVariants,
  billRowVariants,
  recurringBillAmountVariants,
  recurringBillLabelVariants,
  themeBorderVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import { DashboardCard } from "./dashboard-card";
import { SectionHeader } from "./section-header";

export function RecurringBillsCard() {
  return (
    <DashboardCard>
      <SectionHeader title="Recurring Bills" />

      <ul className={billListVariants()}>
        {recurringBills.map((bill) => (
          <li
            key={bill.name}
            className={cn(billRowVariants(), themeBorderVariants({ theme: bill.theme }))}
          >
            <span className={recurringBillLabelVariants()}>{bill.name}</span>
            <span className={recurringBillAmountVariants()}>
              {formatCurrency(bill.amount)}
            </span>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}
