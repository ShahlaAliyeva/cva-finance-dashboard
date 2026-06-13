import type { BudgetCategory } from "../data/budgets";
import { formatCurrency } from "../data/overview";
import {
  amountTextVariants,
  budgetCategoryFooterVariants,
  budgetCategoryHeaderVariants,
  budgetCategoryItemVariants,
  budgetCategoryMetaVariants,
  budgetProgressFillVariants,
  budgetProgressTrackVariants,
  categoryBarVariants,
  labelTextVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import {
  getBudgetProgress,
  getBudgetRemaining,
  isNearLimit,
} from "../lib/budget-utils";

interface BudgetCategoryItemProps {
  category: BudgetCategory;
}

export function BudgetCategoryItem({ category }: BudgetCategoryItemProps) {
  const progress = getBudgetProgress(category.spent, category.limit);
  const remaining = getBudgetRemaining(category.spent, category.limit);
  const nearLimit = isNearLimit(category.spent, category.limit);

  return (
    <article className={budgetCategoryItemVariants()}>
      <div className={budgetCategoryHeaderVariants()}>
        <div className={budgetCategoryMetaVariants()}>
          <span
            className={categoryBarVariants({ theme: category.theme })}
            style={{ minHeight: "2.75rem" }}
          />
          <div>
            <p className={labelTextVariants({ size: "sm" })}>{category.name}</p>
            <p className={cn(labelTextVariants({ size: "xs" }), "mt-1")}>
              Spent {formatCurrency(category.spent)} of{" "}
              {formatCurrency(category.limit)}
            </p>
          </div>
        </div>

        <p
          className={cn(
            amountTextVariants({ size: "sm" }),
            nearLimit && "text-peach"
          )}
        >
          {progress}%
        </p>
      </div>

      <div className={budgetProgressTrackVariants()}>
        <div
          className={budgetProgressFillVariants({
            theme: category.theme,
            warning: nearLimit,
          })}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className={budgetCategoryFooterVariants()}>
        <p className={labelTextVariants({ size: "xs" })}>
          {nearLimit ? "Near limit" : `${formatCurrency(remaining)} remaining`}
        </p>
        <p className={labelTextVariants({ size: "xs" })}>
          Limit {formatCurrency(category.limit)}
        </p>
      </div>
    </article>
  );
}
