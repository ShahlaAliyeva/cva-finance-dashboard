import { themeChartColor, type ThemeColor } from "@/src/styles";

export type { ThemeColor };

export const summary = {
  balance: 4836.0,
  income: 3814.25,
  expenses: 1700.5,
};

export { overviewTransactions as transactions } from "./transactions";

export { overviewPots as pots } from "./pots";

export { overviewBudgets as budgets } from "./budgets";

export const recurringBills = [
  { name: "Paid Bills", amount: 190.0, theme: "teal" as const },
  { name: "Total Upcoming", amount: 194.98, theme: "peach" as const },
  { name: "Due Soon", amount: 59.98, theme: "cyan" as const },
];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatCurrencyCompact(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function getChartDataFromCategories<
  T extends { name: string; amount: number; theme: ThemeColor },
>(categories: T[]) {
  return categories.map((category) => ({
    name: category.name,
    value: category.amount,
    color: themeChartColor[category.theme],
    theme: category.theme,
  }));
}
