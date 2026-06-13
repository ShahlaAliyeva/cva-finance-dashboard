import { cva } from "class-variance-authority";

export const pageContainerVariants = cva(
  "mx-auto max-w-6xl space-y-6 md:space-y-8"
);

export const pageHeaderVariants = cva("space-y-2");

export const overviewGridVariants = cva(
  "grid grid-cols-1 items-start gap-6 xl:grid-cols-2 xl:gap-8"
);

export const overviewColumnVariants = cva("space-y-6 xl:space-y-8");

export const summaryGridVariants = cva(
  "grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 xl:gap-6"
);

export const statsGridVariants = cva(
  "grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
);

export const potsLayoutVariants = cva(
  "flex flex-col gap-8 md:flex-row md:items-center"
);

export const potsGridVariants = cva(
  "grid flex-1 grid-cols-2 gap-x-10 gap-y-8 md:gap-x-12"
);

export const budgetsLayoutVariants = cva(
  "flex flex-col gap-8 md:flex-row md:items-center md:gap-10"
);

export const budgetsChartVariants = cva(
  "relative mx-auto h-[240px] w-[240px] shrink-0 md:mx-0"
);

export const budgetsLegendVariants = cva("flex flex-1 flex-col gap-6");

export const toolbarVariants = cva("space-y-4");

export const toolbarRowVariants = cva(
  "flex flex-col gap-3 lg:flex-row lg:items-center"
);

export const toolbarFiltersVariants = cva("flex flex-wrap gap-2");

export const cardContentVariants = cva("mt-6 border-t border-border/80 pt-6");

export const sectionHeaderVariants = cva(
  "mb-5 flex items-center justify-between gap-3"
);

export const billListVariants = cva("space-y-4");

export const recurringBillLabelVariants = cva("text-sm text-muted-foreground");

export const recurringBillAmountVariants = cva(
  "text-sm font-bold text-foreground"
);
