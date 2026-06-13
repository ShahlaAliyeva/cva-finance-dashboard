import type { RecurringBill } from "../data/recurring-bills";
import { formatCurrency } from "../data/overview";
import {
  amountTextVariants,
  labelTextVariants,
  recurringBillItemMetaVariants,
  recurringBillItemVariants,
  recurringBillStatusBadgeVariants,
  themeBorderVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import {
  formatBillDueDate,
  formatBillFrequency,
  getBillStatusLabel,
} from "../lib/recurring-bill-utils";

interface RecurringBillItemProps {
  bill: RecurringBill;
}

export function RecurringBillItem({ bill }: RecurringBillItemProps) {
  return (
    <article
      className={cn(
        recurringBillItemVariants(),
        themeBorderVariants({ theme: bill.theme })
      )}
    >
      <div className={recurringBillItemMetaVariants()}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className={amountTextVariants({ size: "sm" })}>{bill.name}</p>
            <span
              className={recurringBillStatusBadgeVariants({
                status: bill.status,
              })}
            >
              {getBillStatusLabel(bill.status)}
            </span>
          </div>
          <p className={cn(labelTextVariants({ size: "xs" }), "mt-1")}>
            {formatBillFrequency(bill.frequency)} · Due{" "}
            {formatBillDueDate(bill.dueDate)}
          </p>
        </div>
      </div>

      <p className={cn(amountTextVariants({ size: "sm" }), "shrink-0")}>
        {formatCurrency(bill.amount)}
      </p>
    </article>
  );
}
