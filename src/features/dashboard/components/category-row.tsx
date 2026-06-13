import { formatCurrency, type ThemeColor } from "../data/overview";
import {
  amountTextVariants,
  categoryBarVariants,
  categoryRowVariants,
  labelTextVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";

interface CategoryRowProps {
  label: string;
  amount: number;
  theme: ThemeColor;
}

export function CategoryRow({ label, amount, theme }: CategoryRowProps) {
  return (
    <div className={categoryRowVariants()}>
      <span
        className={categoryBarVariants({ theme })}
        style={{ minHeight: "2.5rem" }}
      />
      <div>
        <p className={labelTextVariants({ size: "xs" })}>{label}</p>
        <p className={cn(amountTextVariants(), "mt-2 leading-none")}>
          {formatCurrency(amount)}
        </p>
      </div>
    </div>
  );
}
