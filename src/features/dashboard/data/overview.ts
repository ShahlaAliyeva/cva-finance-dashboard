export const summary = {
  balance: 4836.0,
  income: 3814.25,
  expenses: 1700.5,
};

export const pots = {
  totalSaved: 850,
  items: [
    { name: "Savings", amount: 159, theme: "teal" as const },
    { name: "Concert Ticket", amount: 110, theme: "purple" as const },
    { name: "Gift", amount: 40, theme: "cyan" as const },
    { name: "New Laptop", amount: 10, theme: "peach" as const },
  ],
};

export const transactions = [
  {
    id: "1",
    name: "Emma Richardson",
    amount: 75.5,
    date: "19 Aug 2024",
    avatar: "ER",
    avatarColor: "bg-peach text-foreground",
  },
  {
    id: "2",
    name: "Savory Bites Bistro",
    amount: -55.5,
    date: "19 Aug 2024",
    avatar: "SB",
    avatarColor: "bg-cyan text-foreground",
  },
  {
    id: "3",
    name: "Daniel Carter",
    amount: -42.3,
    date: "18 Aug 2024",
    avatar: "DC",
    avatarColor: "bg-purple text-white",
  },
  {
    id: "4",
    name: "Sun Park",
    amount: 120.0,
    date: "17 Aug 2024",
    avatar: "SP",
    avatarColor: "bg-teal text-white",
  },
  {
    id: "5",
    name: "Urban Services Hub",
    amount: -65.0,
    date: "17 Aug 2024",
    avatar: "US",
    avatarColor: "bg-muted text-foreground",
  },
];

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

export type ThemeColor = "teal" | "cyan" | "peach" | "purple";

export const themeBarClass: Record<ThemeColor, string> = {
  teal: "bg-teal",
  cyan: "bg-cyan",
  peach: "bg-peach",
  purple: "bg-purple",
};

export const themeBorderClass: Record<ThemeColor, string> = {
  teal: "border-l-teal",
  cyan: "border-l-cyan",
  peach: "border-l-peach",
  purple: "border-l-purple",
};

export const themeChartColor: Record<ThemeColor, string> = {
  teal: "#277C78",
  cyan: "#82C9D7",
  peach: "#F2CDAC",
  purple: "#626070",
};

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
