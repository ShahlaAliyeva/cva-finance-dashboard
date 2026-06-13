import { cva } from "class-variance-authority";

export const recurringBillsOverviewLayoutVariants = cva(
  "flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12"
);

export const recurringBillsOverviewChartVariants = cva(
  "relative mx-auto h-[260px] w-[260px] shrink-0 lg:mx-0"
);

export const recurringBillsOverviewLegendVariants = cva(
  "grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1"
);

export const recurringBillListVariants = cva("space-y-4");

export const recurringBillItemVariants = cva(
  "flex items-center justify-between gap-4 rounded-xl bg-background p-5"
);

export const recurringBillItemMetaVariants = cva("flex min-w-0 flex-1 gap-4");

export const recurringBillStatusBadgeVariants = cva(
  "inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize",
  {
    variants: {
      status: {
        paid: "bg-teal/15 text-teal",
        upcoming: "bg-peach/20 text-foreground",
        "due-soon": "bg-cyan/20 text-foreground",
      },
    },
  }
);

export const recurringBillsStatsGridVariants = cva(
  "grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
);

export const recurringBillSummaryListVariants = cva("space-y-4");
