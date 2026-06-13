import {
  formatCurrency,
  recurringBills,
  themeBorderClass,
} from "../data/overview";
import { cn } from "@/src/lib/cn";
import { DashboardCard } from "./dashboard-card";
import { SectionHeader } from "./section-header";

export function RecurringBillsCard() {
  return (
    <DashboardCard>
      <SectionHeader title="Recurring Bills" />

      <ul className="space-y-4">
        {recurringBills.map((bill) => (
          <li
            key={bill.name}
            className={cn(
              "flex items-center justify-between rounded-xl border-l-4 bg-[#F8F4F0] py-4 pl-5 pr-5",
              themeBorderClass[bill.theme]
            )}
          >
            <span className="text-sm text-[#696868]">{bill.name}</span>
            <span className="text-sm font-bold text-[#201F24]">
              {formatCurrency(bill.amount)}
            </span>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}
