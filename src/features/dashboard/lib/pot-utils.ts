import type { Pot } from "../data/pots";

export type PotFilter = "all" | "nearly-complete" | "in-progress";

export type PotSort =
  | "highest-saved"
  | "lowest-saved"
  | "highest-target"
  | "a-to-z";

const NEARLY_COMPLETE_THRESHOLD = 0.85;

export function getPotProgress(saved: number, target: number) {
  if (target <= 0) return 0;
  return Math.min(Math.round((saved / target) * 100), 100);
}

export function getPotRemaining(saved: number, target: number) {
  return Math.max(target - saved, 0);
}

export function isNearlyComplete(saved: number, target: number) {
  return target > 0 && saved / target >= NEARLY_COMPLETE_THRESHOLD;
}

export function isPotComplete(saved: number, target: number) {
  return target > 0 && saved >= target;
}

export function filterPots(items: Pot[], filter: PotFilter) {
  switch (filter) {
    case "nearly-complete":
      return items.filter((item) => isNearlyComplete(item.saved, item.target));
    case "in-progress":
      return items.filter((item) => !isNearlyComplete(item.saved, item.target));
    case "all":
    default:
      return items;
  }
}

export function sortPots(items: Pot[], sort: PotSort) {
  const sorted = [...items];

  switch (sort) {
    case "lowest-saved":
      return sorted.sort((a, b) => a.saved - b.saved);
    case "highest-target":
      return sorted.sort((a, b) => b.target - a.target);
    case "a-to-z":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "highest-saved":
    default:
      return sorted.sort((a, b) => b.saved - a.saved);
  }
}

export function getPotTotalsRemaining(saved: number, target: number) {
  return Math.max(target - saved, 0);
}
