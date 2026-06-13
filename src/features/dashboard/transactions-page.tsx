"use client";

import { useEffect, useMemo, useState } from "react";
import {
  cardContentVariants,
  pageContainerVariants,
  pageDescriptionVariants,
  pageHeaderVariants,
  pageTitleVariants,
} from "@/src/styles";
import { transactions } from "./data/transactions";
import { DashboardCard } from "./components/dashboard-card";
import { TransactionsList } from "./components/transactions-list";
import { TransactionsPagination } from "./components/transactions-pagination";
import { TransactionsStats } from "./components/transactions-stats";
import { TransactionsToolbar } from "./components/transactions-toolbar";
import {
  filterTransactions,
  getTransactionTotals,
  groupTransactionsByDate,
  paginateItems,
  sortTransactions,
  type TransactionFilter,
  type TransactionSort,
} from "./lib/transaction-utils";

const PAGE_SIZE = 5;

export function TransactionsPage() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<TransactionSort>("latest");
  const [filter, setFilter] = useState<TransactionFilter>("all");
  const [page, setPage] = useState(1);

  const visibleTransactions = useMemo(() => {
    const filtered = filterTransactions(transactions, query, filter);
    return sortTransactions(filtered, sort);
  }, [query, filter, sort]);

  const pagination = useMemo(
    () => paginateItems(visibleTransactions, page, PAGE_SIZE),
    [visibleTransactions, page]
  );

  const groupedTransactions = useMemo(
    () => groupTransactionsByDate(pagination.items),
    [pagination.items]
  );

  const totals = useMemo(
    () => getTransactionTotals(visibleTransactions),
    [visibleTransactions]
  );

  useEffect(() => {
    setPage(1);
  }, [query, filter, sort]);

  useEffect(() => {
    if (page > pagination.totalPages) {
      setPage(pagination.totalPages);
    }
  }, [page, pagination.totalPages]);

  return (
    <div className={pageContainerVariants()}>
      <div className={pageHeaderVariants()}>
        <h1 className={pageTitleVariants()}>Transactions</h1>
        <p className={pageDescriptionVariants()}>
          View, search, and filter your recent activity.
        </p>
      </div>

      <TransactionsStats income={totals.income} expense={totals.expense} />

      <DashboardCard>
        <TransactionsToolbar
          query={query}
          sort={sort}
          filter={filter}
          onQueryChange={setQuery}
          onSortChange={setSort}
          onFilterChange={setFilter}
        />

        <div className={cardContentVariants()}>
          <TransactionsList groups={groupedTransactions} />
        </div>

        <TransactionsPagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          startIndex={pagination.startIndex}
          endIndex={pagination.endIndex}
          onPageChange={setPage}
        />
      </DashboardCard>
    </div>
  );
}
