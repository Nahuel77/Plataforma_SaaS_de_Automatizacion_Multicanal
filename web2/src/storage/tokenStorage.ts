
import * as SecureStore from "expo-secure-store";

const ACCESS_TOKEN_KEY = "salem_access_token";
const REFRESH_TOKEN_KEY = "salem_refresh_token";

export const tokenStorage = {
  async saveAccessToken(token: string): Promise<void> {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
  },

  async getAccessToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  },

  async saveRefreshToken(token: string): Promise<void> {
    await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, token);
  },

  async getRefreshToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  },

  async saveTokens(
    accessToken: string,
    refreshToken?: string
  ): Promise<void> {
    await this.saveAccessToken(accessToken);

    if (refreshToken) {
      await this.saveRefreshToken(refreshToken);
    }
  },

  async clearTokens(): Promise<void> {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
  },
};
