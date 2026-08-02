export const Colors = {
  light: {
    background: "#f7f7f7",
    text: "#525252",
    border: "#E2E8F0",
    backgroundElement: "#FFFFFF",
    foregroundElement: "#F8FAFC",
    backgroundSelected: "",
    shadowColor: "#000",
    textSecondary: "#808080",
  },
  dark: {
    background: "#0f172b",
    text: "#f1f5f9",
    backgroundElement: "#364153",
    foregroundElement: "#45556c",
    backgroundCardElement: "#1d293d",
    border: "#314158",
    shadowColor: "#000",
    backgroundSelected: "",
    textSecondary: "#6a7282",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;
