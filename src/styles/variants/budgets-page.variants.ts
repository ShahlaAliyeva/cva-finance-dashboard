import { cva } from "class-variance-authority";

export const budgetsOverviewLayoutVariants = cva(
  "flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12"
);

export const budgetsOverviewChartVariants = cva(
  "relative mx-auto h-[260px] w-[260px] shrink-0 lg:mx-0"
);

export const budgetsOverviewLegendVariants = cva(
  "grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1"
);

export const budgetCategoryListVariants = cva("space-y-4");

export const budgetCategoryItemVariants = cva(
  "rounded-xl bg-background p-5 transition-colors"
);

export const budgetCategoryHeaderVariants = cva(
  "mb-4 flex items-start justify-between gap-4"
);

export const budgetCategoryMetaVariants = cva("flex gap-4");

export const budgetProgressTrackVariants = cva(
  "h-2 w-full overflow-hidden rounded-full bg-border/60"
);

export const budgetProgressFillVariants = cva("h-full rounded-full transition-all", {
  variants: {
    theme: {
      teal: "bg-teal",
      cyan: "bg-cyan",
      peach: "bg-peach",
      purple: "bg-purple",
    },
    warning: {
      true: "bg-peach",
      false: "",
    },
  },
  defaultVariants: {
    warning: false,
  },
});

export const budgetCategoryFooterVariants = cva(
  "mt-3 flex items-center justify-between gap-3"
);

export const budgetsStatsGridVariants = cva(
  "grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
);
