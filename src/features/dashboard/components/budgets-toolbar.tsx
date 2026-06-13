"use client";

import {
  filterPillVariants,
  toolbarFiltersVariants,
  toolbarRowVariants,
  toolbarSelectVariants,
  toolbarVariants,
} from "@/src/styles";
import type { BudgetFilter, BudgetSort } from "../lib/budget-utils";

const filterOptions: { id: BudgetFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "near-limit", label: "Near Limit" },
  { id: "under-budget", label: "Under Budget" },
];

const sortOptions: { id: BudgetSort; label: string }[] = [
  { id: "highest-spent", label: "Highest Spent" },
  { id: "lowest-spent", label: "Lowest Spent" },
  { id: "highest-limit", label: "Highest Limit" },
  { id: "a-to-z", label: "A to Z" },
];

interface BudgetsToolbarProps {
  sort: BudgetSort;
  filter: BudgetFilter;
  onSortChange: (value: BudgetSort) => void;
  onFilterChange: (value: BudgetFilter) => void;
}

export function BudgetsToolbar({
  sort,
  filter,
  onSortChange,
  onFilterChange,
}: BudgetsToolbarProps) {
  return (
    <div className={toolbarVariants()}>
      <div className={toolbarRowVariants()}>
        <p className="text-sm font-medium text-foreground">
          Filter and sort your budget categories
        </p>

        <div className="flex items-center gap-2">
          <label htmlFor="budget-sort" className="sr-only">
            Sort budgets
          </label>
          <select
            id="budget-sort"
            value={sort}
            onChange={(event) =>
              onSortChange(event.target.value as BudgetSort)
            }
            className={toolbarSelectVariants()}
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                Sort: {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={toolbarFiltersVariants()}>
        {filterOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onFilterChange(option.id)}
            className={filterPillVariants({ active: filter === option.id })}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
