import type { RecurringBill } from "../data/recurring-bills";
import { recurringBillListVariants } from "@/src/styles";
import { RecurringBillItem } from "./recurring-bill-item";

interface RecurringBillListProps {
  bills: RecurringBill[];
}

export function RecurringBillList({ bills }: RecurringBillListProps) {
  if (bills.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No bills match your filters.
      </p>
    );
  }

  return (
    <div className={recurringBillListVariants()}>
      {bills.map((bill) => (
        <RecurringBillItem key={bill.id} bill={bill} />
      ))}
    </div>
  );
}
