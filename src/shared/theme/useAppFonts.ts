import { useFonts } from "expo-font";

import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";

import { fontFamily } from "./tokens/typography";

const appFonts = {
  [fontFamily.regular]: DMSans_400Regular,
  [fontFamily.medium]: DMSans_500Medium,
  [fontFamily.semibold]: DMSans_600SemiBold,
  [fontFamily.bold]: DMSans_700Bold,
};

export function useAppFonts() {
  const [fontsLoaded, fontError] = useFonts(appFonts);

  return {
    fontsLoaded,
    fontError,
  };
}
