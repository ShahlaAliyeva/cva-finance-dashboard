import { themeChartColor, type ThemeColor } from "@/src/styles";

export type { ThemeColor };

export const summary = {
  balance: 4836.0,
  income: 3814.25,
  expenses: 1700.5,
};

export { overviewTransactions as transactions } from "./transactions";

export const pots = {
  totalSaved: 850,
  items: [
    { name: "Savings", amount: 159, theme: "teal" as const },
    { name: "Concert Ticket", amount: 110, theme: "purple" as const },
    { name: "Gift", amount: 40, theme: "cyan" as const },
    { name: "New Laptop", amount: 10, theme: "peach" as const },
  ],
};

export const budgets = {
  spent: 338,
  limit: 975,
  categories: [
    { name: "Entertainment", amount: 50, theme: "teal" as const },
    { name: "Bills", amount: 750, theme: "cyan" as const },
    { name: "Dining Out", amount: 75, theme: "peach" as const },
    { name: "Personal Care", amount: 100, theme: "purple" as const },
  ],
};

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
