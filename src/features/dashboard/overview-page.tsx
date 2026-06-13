import { BudgetsCard } from "./components/budgets-card";
import { PotsCard } from "./components/pots-card";
import { RecurringBillsCard } from "./components/recurring-bills-card";
import { SummaryCards } from "./components/summary-cards";
import { TransactionsCard } from "./components/transactions-card";

export function OverviewPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 md:space-y-8">
      <h1 className="text-2xl font-bold text-foreground md:text-3xl">Overview</h1>

      <SummaryCards />

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2 xl:gap-8">
        <div className="space-y-6 xl:space-y-8">
          <PotsCard />
          <TransactionsCard />
        </div>

        <div className="space-y-6 xl:space-y-8">
          <BudgetsCard />
          <RecurringBillsCard />
        </div>
      </div>
    </div>
  );
}
