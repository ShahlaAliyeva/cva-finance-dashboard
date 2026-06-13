"use client";

import {
  filterPillVariants,
  toolbarFiltersVariants,
  toolbarRowVariants,
  toolbarSelectVariants,
  toolbarVariants,
} from "@/src/styles";
import type { PotFilter, PotSort } from "../lib/pot-utils";

const filterOptions: { id: PotFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "nearly-complete", label: "Nearly Complete" },
  { id: "in-progress", label: "In Progress" },
];

const sortOptions: { id: PotSort; label: string }[] = [
  { id: "highest-saved", label: "Highest Saved" },
  { id: "lowest-saved", label: "Lowest Saved" },
  { id: "highest-target", label: "Highest Target" },
  { id: "a-to-z", label: "A to Z" },
];

interface PotsToolbarProps {
  sort: PotSort;
  filter: PotFilter;
  onSortChange: (value: PotSort) => void;
  onFilterChange: (value: PotFilter) => void;
}

export function PotsToolbar({
  sort,
  filter,
  onSortChange,
  onFilterChange,
}: PotsToolbarProps) {
  return (
    <div className={toolbarVariants()}>
      <div className={toolbarRowVariants()}>
        <p className="text-sm font-medium text-foreground">
          Filter and sort your savings pots
        </p>

        <div className="flex items-center gap-2">
          <label htmlFor="pot-sort" className="sr-only">
            Sort pots
          </label>
          <select
            id="pot-sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value as PotSort)}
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
