import {
  formatCurrencyCompact,
  pots,
} from "../data/overview";
import { CategoryRow } from "./category-row";
import { DashboardCard } from "./dashboard-card";
import { PotJarIcon } from "./icons";
import { SectionHeader } from "./section-header";

export function PotsCard() {
  return (
    <DashboardCard>
      <SectionHeader title="Pots" />

      <div className="flex flex-col gap-8 md:flex-row md:items-center">
        <div className="flex w-full min-w-0 items-center gap-4 overflow-hidden rounded-xl bg-[#F8F4F0] px-5 py-7 md:w-auto md:min-w-[220px] md:max-w-[280px]">
          <PotJarIcon className="h-9 w-9 shrink-0 text-[#277C78]" />
          <div className="min-w-0 flex-1">
            <p className="text-xs leading-none text-[#696868]">Total Saved</p>
            <p className="mt-2 text-xl font-bold leading-tight text-[#201F24] sm:text-2xl">
              {formatCurrencyCompact(pots.totalSaved)}
            </p>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-x-10 gap-y-8 md:gap-x-12">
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
