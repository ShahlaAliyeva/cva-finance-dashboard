import { formatCurrencyCompact, pots } from "../data/overview";
import {
  amountTextVariants,
  iconAccentVariants,
  labelTextVariants,
  mutedPanelVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import { PotJarIcon } from "./icons";

export function PotTotalSavedPanel() {
  return (
    <div
      className={mutedPanelVariants({
        layout: "row",
        width: "auto",
      })}
    >
      <PotJarIcon className={iconAccentVariants({ size: "md" })} />
      <div className="min-w-0 flex-1">
        <p className={labelTextVariants({ size: "xs" })}>Total Saved</p>
        <p className={cn(amountTextVariants({ size: "lg" }), "mt-2")}>
          {formatCurrencyCompact(pots.totalSaved)}
        </p>
      </div>
    </div>
  );
}
