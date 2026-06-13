import { cva } from "class-variance-authority";

export const toastVariants = cva(
  "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border px-4 py-3 shadow-md transition-all",
  {
    variants: {
      variant: {
        success: "border-green-200 bg-green-50 text-green-900",
        error: "border-red-200 bg-red-50 text-red-900",
      },
    },
    defaultVariants: {
      variant: "success",
    },
  }
);
