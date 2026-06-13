import {
  overviewColumnVariants,
  overviewGridVariants,
  pageContainerVariants,
  pageTitleVariants,
} from "@/src/styles";
import { BudgetsCard } from "./components/budgets-card";
import { PotsCard } from "./components/pots-card";
import { RecurringBillsCard } from "./components/recurring-bills-card";
import { SummaryCards } from "./components/summary-cards";
import { TransactionsCard } from "./components/transactions-card";

export function OverviewPage() {
  return (
    <div className={pageContainerVariants()}>
      <h1 className={pageTitleVariants()}>Overview</h1>

      <SummaryCards />

      <div className={overviewGridVariants()}>
        <div className={overviewColumnVariants()}>
          <PotsCard />
          <TransactionsCard />
        </div>

        <div className={overviewColumnVariants()}>
          <BudgetsCard />
          <RecurringBillsCard />
        </div>
      </div>
    </div>
  );
}
