import { apiClient } from "@/services/api/apiClient";

import type {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
} from "../types/auth.types";

export const authService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post("/auth/login", data);

    return response.data;
  },

  async register(data: RegisterRequest) {
    const response = await apiClient.post("/auth/register", data);

    return response.data;
  },

  async logout() {
    await apiClient.post("/auth/logout");
  },

  async getMe() {
    const response = await apiClient.get("/users/me");

    return response.data;
  },
};
