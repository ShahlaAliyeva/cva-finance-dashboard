/**
 * Single source of truth for palette hex values.
 * CSS tokens in tokens.css must stay in sync with these values.
 */
export const colors = {
  background: "#F8F4F0",
  foreground: "#201F24",
  card: "#FFFFFF",
  sidebar: "#060607",
  sidebarForeground: "#B3B3B3",
  border: "#DFE0E6",
  muted: "#F2EEEA",
  mutedForeground: "#696868",
  primary: "#277C78",
  primaryForeground: "#FFFFFF",
  positive: "#277C78",
  accent: {
    teal: "#277C78",
    cyan: "#82C9D7",
    peach: "#F2CDAC",
    purple: "#626070",
  },
} as const;

export type AccentColor = keyof typeof colors.accent;

export const themeChartColor: Record<AccentColor, string> = colors.accent;
