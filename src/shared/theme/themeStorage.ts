import AsyncStorage from "@react-native-async-storage/async-storage";

import { STORAGE_KEYS } from "../constants/storageKeys";
import type { ThemePreference } from "./types";

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

export async function getThemePreference(): Promise<ThemePreference | null> {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.THEME_PREFERENCE);

  return isThemePreference(value) ? value : null;
}

export async function saveThemePreference(
  preference: ThemePreference,
): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.THEME_PREFERENCE, preference);
}
