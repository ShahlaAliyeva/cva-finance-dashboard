import { transactions } from "../data/overview";
import { DashboardCard } from "./dashboard-card";
import { SectionHeader } from "./section-header";
import { TransactionRow } from "./transaction-row";

export function TransactionsCard() {
  return (
    <DashboardCard>
      <SectionHeader
        title="Transactions"
        actionLabel="View All"
        actionHref="/dashboard/transactions"
      />

      <ul>
        {transactions.map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} />
        ))}
      </ul>
    </DashboardCard>
  );
}
