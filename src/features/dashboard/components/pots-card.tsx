import {
  formatCurrencyCompact,
  pots,
} from "../data/overview";
import {
  amountTextVariants,
  iconAccentVariants,
  labelTextVariants,
  mutedPanelVariants,
  potsGridVariants,
  potsLayoutVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import { CategoryRow } from "./category-row";
import { DashboardCard } from "./dashboard-card";
import { PotJarIcon } from "./icons";
import { SectionHeader } from "./section-header";

export function PotsCard() {
  return (
    <DashboardCard>
      <SectionHeader title="Pots" />

      <div className={potsLayoutVariants()}>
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

        <div className={potsGridVariants()}>
          {pots.items.map((pot) => (
            <CategoryRow
              key={pot.name}
              label={pot.name}
              amount={pot.amount}
              theme={pot.theme}
            />
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}
