import type { Pot } from "../data/pots";
import { potListVariants } from "@/src/styles";
import { PotItem } from "./pot-item";

interface PotListProps {
  pots: Pot[];
}

export function PotList({ pots }: PotListProps) {
  if (pots.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No pots match your filters.
      </p>
    );
  }

  return (
    <div className={potListVariants()}>
      {pots.map((pot) => (
        <PotItem key={pot.id} pot={pot} />
      ))}
    </div>
  );
}
