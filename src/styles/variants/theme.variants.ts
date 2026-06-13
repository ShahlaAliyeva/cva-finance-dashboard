import { cva } from "class-variance-authority";
import { themeChartColor } from "../colors";

export type ThemeColor = "teal" | "cyan" | "peach" | "purple";

export type AvatarTone = "peach" | "cyan" | "purple" | "teal" | "muted";

export { themeChartColor };

export const themeBorderVariants = cva("border-l-4", {
  variants: {
    theme: {
      teal: "border-l-teal",
      cyan: "border-l-cyan",
      peach: "border-l-peach",
      purple: "border-l-purple",
    },
  },
});

export const iconAccentVariants = cva("", {
  variants: {
    tone: {
      primary: "text-primary",
      inverse: "text-white",
    },
    size: {
      md: "h-9 w-9",
      lg: "h-10 w-10",
    },
  },
  defaultVariants: {
    tone: "primary",
    size: "lg",
  },
});
