import {
  formatCurrency,
  transactions,
} from "../data/overview";
import { cn } from "@/src/lib/cn";
import { DashboardCard } from "./dashboard-card";
import { SectionHeader } from "./section-header";

export function TransactionsCard() {
  return (
    <DashboardCard>
      <SectionHeader title="Transactions" actionLabel="View All" />

      <ul className="space-y-4">
        {transactions.map((transaction) => {
          const isPositive = transaction.amount > 0;

          return (
            <li
              key={transaction.id}
              className="flex items-center justify-between gap-4 border-b border-border/60 pb-4 last:border-b-0 last:pb-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    transaction.avatarColor
                  )}
                >
                  {transaction.avatar}
                </span>
                <p className="truncate font-bold text-foreground">
                  {transaction.name}
                </p>
              </div>

              <div className="text-right">
                <p
                  className={cn(
                    "font-bold",
                    isPositive ? "text-positive" : "text-foreground"
                  )}
                >
                  {isPositive ? "+" : "-"}
                  {formatCurrency(Math.abs(transaction.amount))}
                </p>
                <p className="text-xs text-foreground/50">{transaction.date}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}
