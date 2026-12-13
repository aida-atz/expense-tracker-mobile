import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const ACCESS_TOKEN_KEY = "expense_tracker.access_token";

const storageOptions: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

export const authStorage = {
  async saveToken(token: string): Promise<void> {
    if (Platform.OS === "web") {
      return;
    }

    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token, storageOptions);
  },

  async getToken(): Promise<string | null> {
    if (Platform.OS === "web") {
      return null;
    }

    return SecureStore.getItemAsync(ACCESS_TOKEN_KEY, storageOptions);
  },

  async removeToken(): Promise<void> {
    if (Platform.OS === "web") {
      return;
    }

    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY, storageOptions);
  },
};
