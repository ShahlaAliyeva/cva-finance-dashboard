import type { BillStatus, RecurringBill } from "../data/recurring-bills";

export type RecurringBillFilter = BillStatus | "all";

export type RecurringBillSort =
  | "highest-amount"
  | "lowest-amount"
  | "due-date"
  | "a-to-z";

export function filterRecurringBills(
  items: RecurringBill[],
  filter: RecurringBillFilter
) {
  if (filter === "all") return items;
  return items.filter((item) => item.status === filter);
}

export function sortRecurringBills(
  items: RecurringBill[],
  sort: RecurringBillSort
) {
  const sorted = [...items];

  switch (sort) {
    case "lowest-amount":
      return sorted.sort((a, b) => a.amount - b.amount);
    case "due-date":
      return sorted.sort(
        (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      );
    case "a-to-z":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "highest-amount":
    default:
      return sorted.sort((a, b) => b.amount - a.amount);
  }
}

export function formatBillDueDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatBillFrequency(frequency: RecurringBill["frequency"]) {
  return frequency.charAt(0).toUpperCase() + frequency.slice(1);
}

export function getBillStatusLabel(status: BillStatus) {
  switch (status) {
    case "paid":
      return "Paid";
    case "upcoming":
      return "Upcoming";
    case "due-soon":
      return "Due Soon";
  }
}
