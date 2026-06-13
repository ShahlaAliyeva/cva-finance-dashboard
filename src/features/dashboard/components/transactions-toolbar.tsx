"use client";

import { Input } from "@/src/components/ui/input/input";
import {
  filterPillVariants,
  searchIconVariants,
  searchInputVariants,
  toolbarFiltersVariants,
  toolbarRowVariants,
  toolbarSelectVariants,
  toolbarVariants,
} from "@/src/styles";
import type {
  TransactionFilter,
  TransactionSort,
} from "../lib/transaction-utils";
import { SearchIcon } from "./icons";

const filterOptions: { id: TransactionFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "income", label: "Income" },
  { id: "expense", label: "Expense" },
];

const sortOptions: { id: TransactionSort; label: string }[] = [
  { id: "latest", label: "Latest" },
  { id: "oldest", label: "Oldest" },
  { id: "highest", label: "Highest" },
  { id: "lowest", label: "Lowest" },
  { id: "a-to-z", label: "A to Z" },
];

interface TransactionsToolbarProps {
  query: string;
  sort: TransactionSort;
  filter: TransactionFilter;
  onQueryChange: (value: string) => void;
  onSortChange: (value: TransactionSort) => void;
  onFilterChange: (value: TransactionFilter) => void;
}

export function TransactionsToolbar({
  query,
  sort,
  filter,
  onQueryChange,
  onSortChange,
  onFilterChange,
}: TransactionsToolbarProps) {
  return (
    <div className={toolbarVariants()}>
      <div className={toolbarRowVariants()}>
        <div className="relative flex-1">
          <SearchIcon className={searchIconVariants()} />
          <Input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search by name or category"
            className={searchInputVariants()}
          />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="transaction-sort" className="sr-only">
            Sort transactions
          </label>
          <select
            id="transaction-sort"
            value={sort}
            onChange={(event) =>
              onSortChange(event.target.value as TransactionSort)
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
