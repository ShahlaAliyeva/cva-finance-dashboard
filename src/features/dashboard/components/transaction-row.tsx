import { formatCurrency } from "../data/overview";
import type { Transaction } from "../data/transactions";
import {
  amountTextVariants,
  avatarVariants,
  labelTextVariants,
  transactionRowVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";

interface TransactionRowProps {
  transaction: Transaction;
  showCategory?: boolean;
  className?: string;
}

export function TransactionRow({
  transaction,
  showCategory = false,
  className,
}: TransactionRowProps) {
  const isPositive = transaction.amount > 0;

  return (
    <li className={cn(transactionRowVariants(), className)}>
      <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
        <span className={avatarVariants({ tone: transaction.avatarTone })}>
          {transaction.avatar}
        </span>

        <div className="min-w-0">
          <p className={amountTextVariants({ size: "sm" })}>{transaction.name}</p>
          {showCategory && (
            <p className={cn(labelTextVariants({ size: "xs" }), "mt-1")}>
              {transaction.category}
            </p>
          )}
        </div>
      </div>

      <div className="shrink-0 text-right">
        <p
          className={amountTextVariants({
            size: "sm",
            tone: isPositive ? "positive" : "default",
          })}
        >
          {isPositive ? "+" : "-"}
          {formatCurrency(Math.abs(transaction.amount))}
        </p>
        {!showCategory && (
          <p className={cn(labelTextVariants({ size: "xs" }), "mt-1")}>
            {transaction.date}
          </p>
        )}
      </div>
    </li>
  );
}
