import { formatCurrency } from "../data/overview";
import type { ThemeColor } from "@/src/styles";
import {
  billRowVariants,
  recurringBillAmountVariants,
  recurringBillLabelVariants,
  recurringBillSummaryListVariants,
  themeBorderVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";

interface SummaryBill {
  name: string;
  amount: number;
  theme: ThemeColor;
}

interface RecurringBillSummaryRowsProps {
  items: SummaryBill[];
}

export function RecurringBillSummaryRows({
  items,
}: RecurringBillSummaryRowsProps) {
  return (
    <ul className={recurringBillSummaryListVariants()}>
      {items.map((bill) => (
        <li
          key={bill.name}
          className={cn(
            billRowVariants(),
            themeBorderVariants({ theme: bill.theme })
          )}
        >
          <span className={recurringBillLabelVariants()}>{bill.name}</span>
          <span className={recurringBillAmountVariants()}>
            {formatCurrency(bill.amount)}
          </span>
        </li>
      ))}
    </ul>
  );
}
