"use client";

import { Button } from "@/src/components/ui/button/button";
import {
  labelTextVariants,
  pageButtonVariants,
  paginationContainerVariants,
  paginationControlsVariants,
  paginationEllipsisVariants,
  paginationNavButtonVariants,
  paginationPageListVariants,
} from "@/src/styles";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

interface TransactionsPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  onPageChange: (page: number) => void;
}

function getPageNumbers(currentPage: number, totalPages: number) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, "ellipsis", totalPages] as const;
  }

  if (currentPage >= totalPages - 2) {
    return [
      1,
      "ellipsis",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ] as const;
  }

  return [
    1,
    "ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis",
    totalPages,
  ] as const;
}

export function TransactionsPagination({
  currentPage,
  totalPages,
  totalItems,
  startIndex,
  endIndex,
  onPageChange,
}: TransactionsPaginationProps) {
  if (totalItems === 0) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <div className={paginationContainerVariants()}>
      <p className={labelTextVariants()}>
        Showing{" "}
        <span className="font-bold text-foreground">
          {startIndex}-{endIndex}
        </span>{" "}
        of{" "}
        <span className="font-bold text-foreground">{totalItems}</span>{" "}
        transactions
      </p>

      <div className={paginationControlsVariants()}>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={paginationNavButtonVariants()}
        >
          <ChevronLeftIcon className="h-4 w-4" />
          Prev
        </Button>

        <div className={paginationPageListVariants()}>
          {pages.map((page, index) =>
            page === "ellipsis" ? (
              <span key={`ellipsis-${index}`} className={paginationEllipsisVariants()}>
                ...
              </span>
            ) : (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={pageButtonVariants({ active: currentPage === page })}
              >
                {page}
              </button>
            )
          )}
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={paginationNavButtonVariants()}
        >
          Next
          <ChevronRightIcon className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
