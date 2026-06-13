import type { ThemeColor } from "@/src/styles";

export interface Pot {
  id: string;
  name: string;
  theme: ThemeColor;
  saved: number;
  target: number;
  showOnOverview?: boolean;
}

export const potItems: Pot[] = [
  {
    id: "savings",
    name: "Savings",
    theme: "teal",
    saved: 159,
    target: 200,
    showOnOverview: true,
  },
  {
    id: "concert-ticket",
    name: "Concert Ticket",
    theme: "purple",
    saved: 110,
    target: 150,
    showOnOverview: true,
  },
  {
    id: "gift",
    name: "Gift",
    theme: "cyan",
    saved: 40,
    target: 50,
    showOnOverview: true,
  },
  {
    id: "new-laptop",
    name: "New Laptop",
    theme: "peach",
    saved: 10,
    target: 1500,
    showOnOverview: true,
  },
  {
    id: "emergency-fund",
    name: "Emergency Fund",
    theme: "purple",
    saved: 531,
    target: 1000,
    showOnOverview: false,
  },
];

export const potsSummary = {
  totalSaved: potItems.reduce((total, pot) => total + pot.saved, 0),
  totalTarget: potItems.reduce((total, pot) => total + pot.target, 0),
};

/** Shape used by overview pots card */
export const overviewPots = {
  totalSaved: potsSummary.totalSaved,
  items: potItems
    .filter((pot) => pot.showOnOverview !== false)
    .map((pot) => ({
      name: pot.name,
      amount: pot.saved,
      theme: pot.theme,
    })),
};
