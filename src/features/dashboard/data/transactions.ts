import type { AvatarTone } from "@/src/styles";

export type TransactionCategory =
  | "General"
  | "Dining Out"
  | "Transportation"
  | "Bills"
  | "Entertainment"
  | "Income";

export interface Transaction {
  id: string;
  name: string;
  amount: number;
  date: string;
  sortDate: string;
  avatar: string;
  avatarTone: AvatarTone;
  category: TransactionCategory;
}

export const transactions: Transaction[] = [
  {
    id: "1",
    name: "Emma Richardson",
    amount: 75.5,
    date: "19 Aug 2024",
    sortDate: "2024-08-19",
    avatar: "ER",
    avatarTone: "peach",
    category: "Income",
  },
  {
    id: "2",
    name: "Savory Bites Bistro",
    amount: -55.5,
    date: "19 Aug 2024",
    sortDate: "2024-08-19",
    avatar: "SB",
    avatarTone: "cyan",
    category: "Dining Out",
  },
  {
    id: "3",
    name: "Daniel Carter",
    amount: -42.3,
    date: "18 Aug 2024",
    sortDate: "2024-08-18",
    avatar: "DC",
    avatarTone: "purple",
    category: "General",
  },
  {
    id: "4",
    name: "Sun Park",
    amount: 120.0,
    date: "17 Aug 2024",
    sortDate: "2024-08-17",
    avatar: "SP",
    avatarTone: "teal",
    category: "Income",
  },
  {
    id: "5",
    name: "Urban Services Hub",
    amount: -65.0,
    date: "17 Aug 2024",
    sortDate: "2024-08-17",
    avatar: "US",
    avatarTone: "muted",
    category: "Bills",
  },
  {
    id: "6",
    name: "Spark Electric Solutions",
    amount: -102.5,
    date: "16 Aug 2024",
    sortDate: "2024-08-16",
    avatar: "SE",
    avatarTone: "peach",
    category: "Bills",
  },
  {
    id: "7",
    name: "James Thompson",
    amount: -25.0,
    date: "15 Aug 2024",
    sortDate: "2024-08-15",
    avatar: "JT",
    avatarTone: "cyan",
    category: "General",
  },
  {
    id: "8",
    name: "Olivia Ray",
    amount: 45.0,
    date: "14 Aug 2024",
    sortDate: "2024-08-14",
    avatar: "OR",
    avatarTone: "teal",
    category: "Income",
  },
  {
    id: "9",
    name: "Metro Line Transit",
    amount: -18.75,
    date: "13 Aug 2024",
    sortDate: "2024-08-13",
    avatar: "ML",
    avatarTone: "purple",
    category: "Transportation",
  },
  {
    id: "10",
    name: "Cinema Central",
    amount: -32.0,
    date: "12 Aug 2024",
    sortDate: "2024-08-12",
    avatar: "CC",
    avatarTone: "muted",
    category: "Entertainment",
  },
  {
    id: "11",
    name: "Lily Sparrow",
    amount: 90.0,
    date: "11 Aug 2024",
    sortDate: "2024-08-11",
    avatar: "LS",
    avatarTone: "peach",
    category: "Income",
  },
  {
    id: "12",
    name: "Urban Transit Hub",
    amount: -28.4,
    date: "10 Aug 2024",
    sortDate: "2024-08-10",
    avatar: "UT",
    avatarTone: "cyan",
    category: "Transportation",
  },
];

export const overviewTransactions = transactions.slice(0, 5);
