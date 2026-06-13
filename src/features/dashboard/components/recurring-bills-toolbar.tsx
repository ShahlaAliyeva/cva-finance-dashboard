"use client";

import {
  filterPillVariants,
  toolbarFiltersVariants,
  toolbarRowVariants,
  toolbarSelectVariants,
  toolbarVariants,
} from "@/src/styles";
import type {
  RecurringBillFilter,
  RecurringBillSort,
} from "../lib/recurring-bill-utils";

const filterOptions: { id: RecurringBillFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "paid", label: "Paid" },
  { id: "upcoming", label: "Upcoming" },
  { id: "due-soon", label: "Due Soon" },
];

const sortOptions: { id: RecurringBillSort; label: string }[] = [
  { id: "highest-amount", label: "Highest Amount" },
  { id: "lowest-amount", label: "Lowest Amount" },
  { id: "due-date", label: "Due Date" },
  { id: "a-to-z", label: "A to Z" },
];

interface RecurringBillsToolbarProps {
  sort: RecurringBillSort;
  filter: RecurringBillFilter;
  onSortChange: (value: RecurringBillSort) => void;
  onFilterChange: (value: RecurringBillFilter) => void;
}

export function RecurringBillsToolbar({
  sort,
  filter,
  onSortChange,
  onFilterChange,
}: RecurringBillsToolbarProps) {
  return (
    <div className={toolbarVariants()}>
      <div className={toolbarRowVariants()}>
        <p className="text-sm font-medium text-foreground">
          Filter and sort your recurring bills
        </p>

        <div className="flex items-center gap-2">
          <label htmlFor="recurring-bill-sort" className="sr-only">
            Sort recurring bills
          </label>
          <select
            id="recurring-bill-sort"
            value={sort}
            onChange={(event) =>
              onSortChange(event.target.value as RecurringBillSort)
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
