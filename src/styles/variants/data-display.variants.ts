import { cva } from "class-variance-authority";

export const categoryBarVariants = cva("w-1 shrink-0 rounded-full", {
  variants: {
    theme: {
      teal: "bg-teal",
      cyan: "bg-cyan",
      peach: "bg-peach",
      purple: "bg-purple",
    },
  },
});

export const categoryRowVariants = cva("flex gap-4");

export const transactionRowVariants = cva(
  "flex items-center justify-between gap-4 border-b border-border/80 py-4 last:border-b-0"
);

export const avatarVariants = cva(
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold",
  {
    variants: {
      tone: {
        peach: "bg-peach text-foreground",
        cyan: "bg-cyan text-foreground",
        purple: "bg-purple text-white",
        teal: "bg-teal text-white",
        muted: "bg-background text-foreground",
      },
    },
  }
);

export const transactionListVariants = cva("space-y-6");

export const transactionGroupVariants = cva("");
