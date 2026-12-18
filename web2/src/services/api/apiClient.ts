
import axios from "axios";
import { tokenStorage } from "@/storage/tokenStorage";

export const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Interceptor de requests
apiClient.interceptors.request.use(
  async (config) => {
    const token = await tokenStorage.getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de responses
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const url = error.config?.url ?? "";

      // No borrar tokens por credenciales incorrectas
      // durante login o registro.
      const isAuthRequest =
        url.includes("/auth/login") ||
        url.includes("/auth/register");

      if (!isAuthRequest) {
        await tokenStorage.clearTokens();
      }
    }

    return Promise.reject(error);
  }
);
