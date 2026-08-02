import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type ThemeName = keyof typeof Colors;

export function useTheme() {
  const scheme = useColorScheme() as ThemeName | "unspecified";

  const theme: ThemeName = scheme === "unspecified" ? "light" : scheme;

  return Colors[theme];
}
