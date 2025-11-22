// src/context/AuthContext.tsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { jwtDecode } from "jwt-decode";
import type { AuthResponse, User } from "../types/api";
import { loginApi } from "../api/auth";

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (credentials: { username: string; password: string }) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("access_token")
  );
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          // If your backend has /auth/me/, you can call it here.
          // For now, we just keep the token and optionally decode it.
          try {
            const decoded: any = jwtDecode(token);
            // You can map claims to a partial user if useful
            if (!user) {
              setUser({
                id: decoded.user_id ?? 0,
                username: decoded.username ?? decoded.sub ?? "",
                email: decoded.email ?? "",
                first_name: decoded.first_name ?? "",
                last_name: decoded.last_name ?? "",
                role: decoded.role ?? "shop_assistant",
                shop: decoded.shop ?? null,
              });
            }
          } catch (err) {
            console.warn("Failed to decode JWT", err);
          }
        } catch (error) {
          console.error("Failed to init auth", error);
          logout();
        }
      }
      setLoading(false);
    };

    void initAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const login = async ({
    username,
    password,
  }: {
    username: string;
    password: string;
  }) => {
    const data: AuthResponse = await loginApi(username, password);
    const { access, refresh, user: userFromApi } = data;

    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);
    setToken(access);

    if (userFromApi) {
      setUser(userFromApi);
    } else {
      try {
        const decoded: any = jwtDecode(access);
        setUser({
          id: decoded.user_id ?? 0,
          username: decoded.username ?? decoded.sub ?? "",
          email: decoded.email ?? "",
          first_name: decoded.first_name ?? "",
          last_name: decoded.last_name ?? "",
          role: decoded.role ?? "shop_assistant",
          shop: decoded.shop ?? null,
        });
      } catch (err) {
        console.warn("Failed to decode JWT on login", err);
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.clear();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};