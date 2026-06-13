import type { Pot } from "../data/pots";
import { formatCurrency } from "../data/overview";
import {
  amountTextVariants,
  categoryBarVariants,
  labelTextVariants,
  potItemFooterVariants,
  potItemHeaderVariants,
  potItemMetaVariants,
  potItemVariants,
  potProgressFillVariants,
  potProgressTrackVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import {
  getPotProgress,
  getPotRemaining,
  isNearlyComplete,
  isPotComplete,
} from "../lib/pot-utils";

interface PotItemProps {
  pot: Pot;
}

export function PotItem({ pot }: PotItemProps) {
  const progress = getPotProgress(pot.saved, pot.target);
  const remaining = getPotRemaining(pot.saved, pot.target);
  const nearlyComplete = isNearlyComplete(pot.saved, pot.target);
  const complete = isPotComplete(pot.saved, pot.target);

  return (
    <article className={potItemVariants()}>
      <div className={potItemHeaderVariants()}>
        <div className={potItemMetaVariants()}>
          <span
            className={categoryBarVariants({ theme: pot.theme })}
            style={{ minHeight: "2.75rem" }}
          />
          <div>
            <p className={labelTextVariants({ size: "sm" })}>{pot.name}</p>
            <p className={cn(labelTextVariants({ size: "xs" }), "mt-1")}>
              Saved {formatCurrency(pot.saved)} of {formatCurrency(pot.target)}
            </p>
          </div>
        </div>

        <p
          className={cn(
            amountTextVariants({ size: "sm" }),
            complete && "text-teal",
            nearlyComplete && !complete && "text-peach"
          )}
        >
          {progress}%
        </p>
      </div>

      <div className={potProgressTrackVariants()}>
        <div
          className={potProgressFillVariants({
            theme: pot.theme,
            complete,
          })}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className={potItemFooterVariants()}>
        <p className={labelTextVariants({ size: "xs" })}>
          {complete
            ? "Goal reached"
            : nearlyComplete
              ? "Nearly complete"
              : `${formatCurrency(remaining)} to go`}
        </p>
        <p className={labelTextVariants({ size: "xs" })}>
          Target {formatCurrency(pot.target)}
        </p>
      </div>
    </article>
  );
}
