import type { ThemeColor } from "@/src/styles";

export interface BudgetCategory {
  id: string;
  name: string;
  theme: ThemeColor;
  limit: number;
  spent: number;
}

export const budgetCategories: BudgetCategory[] = [
  {
    id: "entertainment",
    name: "Entertainment",
    theme: "teal",
    limit: 50,
    spent: 15,
  },
  {
    id: "bills",
    name: "Bills",
    theme: "cyan",
    limit: 750,
    spent: 200,
  },
  {
    id: "dining-out",
    name: "Dining Out",
    theme: "peach",
    limit: 75,
    spent: 65,
  },
  {
    id: "personal-care",
    name: "Personal Care",
    theme: "purple",
    limit: 100,
    spent: 58,
  },
];

export const budgetSummary = {
  limit: budgetCategories.reduce((total, category) => total + category.limit, 0),
  spent: budgetCategories.reduce((total, category) => total + category.spent, 0),
};

/** Shape used by overview donut card */
export const overviewBudgets = {
  spent: budgetSummary.spent,
  limit: budgetSummary.limit,
  categories: budgetCategories.map((category) => ({
    name: category.name,
    amount: category.limit,
    theme: category.theme,
  })),
};
