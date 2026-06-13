import type { BudgetCategory } from "../data/budgets";

export type BudgetFilter = "all" | "near-limit" | "under-budget";

export type BudgetSort = "highest-spent" | "lowest-spent" | "highest-limit" | "a-to-z";

const NEAR_LIMIT_THRESHOLD = 0.85;

export function getBudgetProgress(spent: number, limit: number) {
  if (limit <= 0) return 0;
  return Math.min(Math.round((spent / limit) * 100), 100);
}

export function getBudgetRemaining(spent: number, limit: number) {
  return Math.max(limit - spent, 0);
}

export function isNearLimit(spent: number, limit: number) {
  return limit > 0 && spent / limit >= NEAR_LIMIT_THRESHOLD;
}

export function filterBudgetCategories(
  items: BudgetCategory[],
  filter: BudgetFilter
) {
  switch (filter) {
    case "near-limit":
      return items.filter((item) => isNearLimit(item.spent, item.limit));
    case "under-budget":
      return items.filter((item) => !isNearLimit(item.spent, item.limit));
    case "all":
    default:
      return items;
  }
}

export function sortBudgetCategories(items: BudgetCategory[], sort: BudgetSort) {
  const sorted = [...items];

  switch (sort) {
    case "lowest-spent":
      return sorted.sort((a, b) => a.spent - b.spent);
    case "highest-limit":
      return sorted.sort((a, b) => b.limit - a.limit);
    case "a-to-z":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "highest-spent":
    default:
      return sorted.sort((a, b) => b.spent - a.spent);
  }
}

export function getBudgetTotals(categories: BudgetCategory[]) {
  return categories.reduce(
    (totals, category) => {
      totals.limit += category.limit;
      totals.spent += category.spent;
      return totals;
    },
    { limit: 0, spent: 0 }
  );
}
