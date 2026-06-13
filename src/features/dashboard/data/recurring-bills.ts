import type { ThemeColor } from "@/src/styles";

export type BillStatus = "paid" | "upcoming" | "due-soon";

export type BillFrequency = "monthly" | "weekly" | "yearly";

export interface RecurringBill {
  id: string;
  name: string;
  amount: number;
  theme: ThemeColor;
  status: BillStatus;
  frequency: BillFrequency;
  dueDate: string;
}

export const recurringBillItems: RecurringBill[] = [
  {
    id: "netflix",
    name: "Netflix",
    amount: 15.99,
    theme: "teal",
    status: "paid",
    frequency: "monthly",
    dueDate: "2024-08-01",
  },
  {
    id: "spotify",
    name: "Spotify",
    amount: 9.99,
    theme: "purple",
    status: "paid",
    frequency: "monthly",
    dueDate: "2024-08-03",
  },
  {
    id: "internet",
    name: "Internet",
    amount: 74.99,
    theme: "cyan",
    status: "paid",
    frequency: "monthly",
    dueDate: "2024-08-05",
  },
  {
    id: "phone-bill",
    name: "Phone Bill",
    amount: 89.03,
    theme: "peach",
    status: "paid",
    frequency: "monthly",
    dueDate: "2024-08-07",
  },
  {
    id: "electric",
    name: "Electric",
    amount: 45.0,
    theme: "peach",
    status: "upcoming",
    frequency: "monthly",
    dueDate: "2024-08-19",
  },
  {
    id: "water",
    name: "Water",
    amount: 32.5,
    theme: "cyan",
    status: "upcoming",
    frequency: "monthly",
    dueDate: "2024-08-22",
  },
  {
    id: "gym",
    name: "Gym Membership",
    amount: 65.0,
    theme: "teal",
    status: "upcoming",
    frequency: "monthly",
    dueDate: "2024-08-25",
  },
  {
    id: "cloud-backup",
    name: "Cloud Backup",
    amount: 52.48,
    theme: "purple",
    status: "upcoming",
    frequency: "monthly",
    dueDate: "2024-08-28",
  },
  {
    id: "amazon-prime",
    name: "Amazon Prime",
    amount: 14.99,
    theme: "cyan",
    status: "due-soon",
    frequency: "monthly",
    dueDate: "2024-08-12",
  },
  {
    id: "adobe",
    name: "Adobe Creative",
    amount: 24.99,
    theme: "teal",
    status: "due-soon",
    frequency: "monthly",
    dueDate: "2024-08-14",
  },
  {
    id: "icloud",
    name: "Apple iCloud",
    amount: 2.99,
    theme: "purple",
    status: "due-soon",
    frequency: "monthly",
    dueDate: "2024-08-15",
  },
  {
    id: "domain",
    name: "Domain Renewal",
    amount: 17.01,
    theme: "peach",
    status: "due-soon",
    frequency: "yearly",
    dueDate: "2024-08-16",
  },
];

function sumByStatus(status: BillStatus) {
  return recurringBillItems
    .filter((bill) => bill.status === status)
    .reduce((total, bill) => total + bill.amount, 0);
}

export const recurringBillsSummary = {
  paidTotal: sumByStatus("paid"),
  upcomingTotal: sumByStatus("upcoming"),
  dueSoonTotal: sumByStatus("due-soon"),
  monthlyTotal: recurringBillItems.reduce((total, bill) => total + bill.amount, 0),
};

/** Shape used by overview recurring bills card */
export const overviewRecurringBills = [
  { name: "Paid Bills", amount: recurringBillsSummary.paidTotal, theme: "teal" as const },
  {
    name: "Total Upcoming",
    amount: recurringBillsSummary.upcomingTotal,
    theme: "peach" as const,
  },
  {
    name: "Due Soon",
    amount: recurringBillsSummary.dueSoonTotal,
    theme: "cyan" as const,
  },
];

export const overviewBillChartCategories = overviewRecurringBills.map((item) => ({
  name: item.name,
  amount: item.amount,
  theme: item.theme,
}));
