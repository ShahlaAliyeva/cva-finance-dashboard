import {
  potsGridVariants,
  potsLayoutVariants,
} from "@/src/styles";
import { pots } from "../data/overview";
import { CategoryRow } from "./category-row";
import { DashboardCard } from "./dashboard-card";
import { PotTotalSavedPanel } from "./pot-total-saved-panel";
import { SectionHeader } from "./section-header";

export function PotsCard() {
  return (
    <DashboardCard>
      <SectionHeader title="Pots" actionHref="/dashboard/pots" />

      <div className={potsLayoutVariants()}>
        <PotTotalSavedPanel />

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
