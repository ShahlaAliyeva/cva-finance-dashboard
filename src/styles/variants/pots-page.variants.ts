import { cva } from "class-variance-authority";

export const potsOverviewLayoutVariants = cva(
  "flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12"
);

export const potsOverviewChartVariants = cva(
  "relative mx-auto h-[260px] w-[260px] shrink-0 lg:mx-0"
);

export const potsOverviewLegendVariants = cva(
  "grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1"
);

export const potListVariants = cva("space-y-4");

export const potItemVariants = cva(
  "rounded-xl bg-background p-5 transition-colors"
);

export const potItemHeaderVariants = cva(
  "mb-4 flex items-start justify-between gap-4"
);

export const potItemMetaVariants = cva("flex gap-4");

export const potProgressTrackVariants = cva(
  "h-2 w-full overflow-hidden rounded-full bg-border/60"
);

export const potProgressFillVariants = cva("h-full rounded-full transition-all", {
  variants: {
    theme: {
      teal: "bg-teal",
      cyan: "bg-cyan",
      peach: "bg-peach",
      purple: "bg-purple",
    },
    complete: {
      true: "bg-teal",
      false: "",
    },
  },
  defaultVariants: {
    complete: false,
  },
});

export const potItemFooterVariants = cva(
  "mt-3 flex items-center justify-between gap-3"
);

export const potsStatsGridVariants = cva(
  "grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
);
