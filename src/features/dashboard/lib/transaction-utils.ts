import type { Transaction } from "../data/transactions";

export type TransactionFilter = "all" | "income" | "expense";

export type TransactionSort =
  | "latest"
  | "oldest"
  | "highest"
  | "lowest"
  | "a-to-z";

export function filterTransactions(
  items: Transaction[],
  query: string,
  type: TransactionFilter
) {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesQuery =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery);

    const matchesType =
      type === "all" ||
      (type === "income" && item.amount > 0) ||
      (type === "expense" && item.amount < 0);

    return matchesQuery && matchesType;
  });
}

export function sortTransactions(items: Transaction[], sort: TransactionSort) {
  const sorted = [...items];

  switch (sort) {
    case "oldest":
      return sorted.sort((a, b) => a.sortDate.localeCompare(b.sortDate));
    case "highest":
      return sorted.sort(
        (a, b) => Math.abs(b.amount) - Math.abs(a.amount)
      );
    case "lowest":
      return sorted.sort(
        (a, b) => Math.abs(a.amount) - Math.abs(b.amount)
      );
    case "a-to-z":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "latest":
    default:
      return sorted.sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  }
}

export function groupTransactionsByDate(items: Transaction[]) {
  return items.reduce<Record<string, Transaction[]>>((groups, item) => {
    const existing = groups[item.date] ?? [];
    groups[item.date] = [...existing, item];
    return groups;
  }, {});
}

export function getTransactionTotals(items: Transaction[]) {
  return items.reduce(
    (totals, item) => {
      if (item.amount > 0) {
        totals.income += item.amount;
      } else {
        totals.expense += Math.abs(item.amount);
      }
      return totals;
    },
    { income: 0, expense: 0 }
  );
}

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number
) {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  return {
    items: items.slice(startIndex, startIndex + pageSize),
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    startIndex: totalItems === 0 ? 0 : startIndex + 1,
    endIndex: Math.min(startIndex + pageSize, totalItems),
  };
}
