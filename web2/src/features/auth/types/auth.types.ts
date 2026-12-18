export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
  businessType: BusinessType;
};

export type BusinessType =
  | "Beleza"
  | "Saúde"
  | "Comércio"
  | "Serviços"
  | "Outro";

export type User = {
  id: string;
  name: string;
  email: string;
  businessType: BusinessType;
  createdAt?: string;
};

export type LoginResponse = {
  user: User;
  accessToken: string;
  refreshToken?: string;
};

export type RegisterResponse = {
  user: User;
  accessToken: string;
  refreshToken?: string;
};

export type AuthResponse = LoginResponse | RegisterResponse;

export type ApiError = {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
};
