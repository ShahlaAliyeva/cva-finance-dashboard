import { cva } from "class-variance-authority";

export const cardVariants = cva("rounded-lg bg-card shadow-sm", {
  variants: {
    padding: {
      md: "p-5 md:p-6",
      sm: "p-5",
    },
  },
  defaultVariants: {
    padding: "md",
  },
});

export const summaryCardVariants = cva("rounded-lg px-5 py-6", {
  variants: {
    variant: {
      dark: "bg-sidebar text-white",
      light: "bg-card shadow-sm",
    },
  },
  defaultVariants: {
    variant: "light",
  },
});

export const mutedPanelVariants = cva("rounded-xl bg-background", {
  variants: {
    padding: {
      md: "px-5 py-7",
      lg: "px-5 py-10 text-center",
    },
    layout: {
      default: "",
      row: "flex min-w-0 items-center gap-4 overflow-hidden",
    },
    width: {
      auto: "w-full md:w-auto md:min-w-[220px] md:max-w-[280px]",
      full: "w-full",
    },
  },
  defaultVariants: {
    padding: "md",
    layout: "default",
    width: "full",
  },
});

export const billRowVariants = cva(
  "flex items-center justify-between rounded-xl border-l-4 bg-background py-4 pl-5 pr-5"
);

export const dividerVariants = cva("border-t border-border/80");
