import { cva } from "class-variance-authority";

export const pageTitleVariants = cva("font-bold text-foreground", {
  variants: {
    size: {
      default: "text-2xl md:text-3xl",
      sm: "text-xl",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export const pageDescriptionVariants = cva("text-sm text-muted-foreground");

export const sectionTitleVariants = cva("text-xl font-bold text-foreground");

export const labelTextVariants = cva("", {
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
    },
    tone: {
      muted: "text-muted-foreground",
      inverse: "text-white/70",
    },
  },
  defaultVariants: {
    size: "sm",
    tone: "muted",
  },
});

export const dateGroupTitleVariants = cva(
  "mb-3 text-xs font-bold uppercase tracking-wide text-muted-foreground"
);

export const amountTextVariants = cva("font-bold", {
  variants: {
    size: {
      sm: "text-sm sm:text-base",
      md: "text-base",
      lg: "text-xl sm:text-2xl leading-tight",
      xl: "text-[2rem] leading-none",
      display: "text-3xl tracking-tight md:text-4xl",
    },
    tone: {
      default: "text-foreground",
      positive: "text-positive",
      inverse: "text-white",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "default",
  },
});

export const linkActionVariants = cva(
  "inline-flex items-center gap-1 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground"
);
