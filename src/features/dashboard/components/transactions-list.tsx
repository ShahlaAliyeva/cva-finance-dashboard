import type { Transaction } from "../data/transactions";
import {
  dateGroupTitleVariants,
  labelTextVariants,
  mutedPanelVariants,
  transactionListVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import { TransactionRow } from "./transaction-row";

interface TransactionsListProps {
  groups: Record<string, Transaction[]>;
}

export function TransactionsList({ groups }: TransactionsListProps) {
  const dates = Object.keys(groups);

  if (dates.length === 0) {
    return (
      <div className={mutedPanelVariants({ padding: "lg" })}>
        <p className={labelTextVariants({ size: "sm" })}>No transactions found</p>
        <p className={cn(labelTextVariants(), "mt-2 font-normal")}>
          Try adjusting your search or filter options.
        </p>
      </div>
    );
  }

  return (
    <div className={transactionListVariants()}>
      {dates.map((date) => (
        <section key={date}>
          <h3 className={dateGroupTitleVariants()}>{date}</h3>
          <ul>
            {groups[date].map((transaction) => (
              <TransactionRow
                key={transaction.id}
                transaction={transaction}
                showCategory
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
