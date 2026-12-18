
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";

import { authService } from "@/features/auth/services/authServices";
import type {
  User,
  LoginRequest,
  RegisterRequest,
} from "@/features/auth/types/auth.types";

import { tokenStorage } from "@/storage/tokenStorage";

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restaurar sesión al iniciar la aplicación
  useEffect(() => {
    async function restoreSession() {
      try {
        const token = await tokenStorage.getAccessToken();

        if (!token) {
          return;
        }

        const response = await authService.getMe();

        setUser(response.user);
      } catch {
        await tokenStorage.clearTokens();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }

    restoreSession();
  }, []);

  // Login
  async function login(data: LoginRequest) {
    const response = await authService.login(data);

    await tokenStorage.saveTokens(
      response.accessToken,
      response.refreshToken
    );

    setUser(response.user);
  }

  // Registro
  async function register(data: RegisterRequest) {
    const response = await authService.register(data);

    await tokenStorage.saveTokens(
      response.accessToken,
      response.refreshToken
    );

    setUser(response.user);
  }

  // Logout
  async function logout() {
    await tokenStorage.clearTokens();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Hook para consumir el contexto
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth debe utilizarse dentro de un AuthProvider"
    );
  }

  return context;
}
