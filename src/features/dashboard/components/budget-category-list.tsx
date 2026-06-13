import type { BudgetCategory } from "../data/budgets";
import { budgetCategoryListVariants } from "@/src/styles";
import { BudgetCategoryItem } from "./budget-category-item";

interface BudgetCategoryListProps {
  categories: BudgetCategory[];
}

export function BudgetCategoryList({ categories }: BudgetCategoryListProps) {
  if (categories.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No budget categories match your filters.
      </p>
    );
  }

  return (
    <div className={budgetCategoryListVariants()}>
      {categories.map((category) => (
        <BudgetCategoryItem key={category.id} category={category} />
      ))}
    </div>
  );
}
