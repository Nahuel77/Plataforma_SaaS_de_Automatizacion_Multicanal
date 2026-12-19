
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
    console.log("========== AXIOS ERROR ==========");
    console.log("Message:", error.message);
    console.log("Code:", error.code);
    console.log("URL:", error.config?.baseURL + error.config?.url);
    console.log("Method:", error.config?.method);
    console.log("Status:", error.response?.status);
    console.log("Response data:", error.response?.data);
    console.log("=================================");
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
