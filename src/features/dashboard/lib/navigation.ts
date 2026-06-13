export const navItems = [
  { id: "overview", label: "Overview", href: "/dashboard" },
  { id: "transactions", label: "Transactions", href: "/dashboard/transactions" },
  { id: "budgets", label: "Budgets", href: "/dashboard/budgets" },
  { id: "pots", label: "Pots", href: "/dashboard/pots" },
  { id: "recurring-bills", label: "Recurring Bills", href: "/dashboard/recurring-bills" },
] as const;

export type NavItemId = (typeof navItems)[number]["id"];
