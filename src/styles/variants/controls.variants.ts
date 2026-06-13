import { cva } from "class-variance-authority";

export const filterPillVariants = cva(
  "rounded-full px-4 py-2 text-sm font-bold transition-colors",
  {
    variants: {
      active: {
        true: "bg-sidebar text-white",
        false: "bg-background text-muted-foreground hover:text-foreground",
      },
    },
    defaultVariants: {
      active: false,
    },
  }
);

export const pageButtonVariants = cva(
  "flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm font-bold transition-colors",
  {
    variants: {
      active: {
        true: "bg-sidebar text-white",
        false: "bg-background text-muted-foreground hover:text-foreground",
      },
    },
    defaultVariants: {
      active: false,
    },
  }
);

export const toolbarSelectVariants = cva(
  "h-11 w-full min-w-[140px] rounded-md border border-border bg-card px-4 text-sm font-bold text-foreground outline-none focus:ring-2 focus:ring-primary/30 lg:w-auto"
);

export const searchInputVariants = cva("h-11 border-border bg-card pl-11");

export const searchIconVariants = cva(
  "pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
);

export const paginationContainerVariants = cva(
  "mt-6 flex flex-col gap-4 border-t border-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between"
);

export const paginationControlsVariants = cva("flex flex-wrap items-center gap-2");

export const paginationPageListVariants = cva("flex items-center gap-1");

export const paginationEllipsisVariants = cva("px-2 text-sm text-muted-foreground");

export const paginationNavButtonVariants = cva(
  "gap-1 border-border bg-card px-3"
);
