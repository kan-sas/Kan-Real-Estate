import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { login as apiLogin, logout as apiLogout, register as apiRegister } from "../api/auth";
import { TokenResponse, UserResponse } from "../types/api";

type AuthContextType = {
  tokenData: TokenResponse | null;
  token?: string;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  updateCurrentUser: (user: UserResponse) => void;
};

const STORAGE_KEY = "kan_auth";
const AuthContext = createContext<AuthContextType | undefined>(undefined);

function sameUser(a: UserResponse, b: UserResponse): boolean {
  return (
    a.id === b.id &&
    a.email === b.email &&
    a.firstName === b.firstName &&
    a.lastName === b.lastName &&
    a.phone === b.phone &&
    a.role === b.role &&
    a.enabled === b.enabled &&
    a.createdAt === b.createdAt
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [tokenData, setTokenData] = useState<TokenResponse | null>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as TokenResponse) : null;
  });

  function persist(data: TokenResponse | null) {
    setTokenData(data);
    if (data) localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    else localStorage.removeItem(STORAGE_KEY);
  }

  // Стабильная ссылка — не меняется между рендерами
  const updateCurrentUser = useCallback((user: UserResponse) => {
    setTokenData((prev) => {
      if (!prev) return prev;
      if (sameUser(prev.user, user)) return prev;
      const next = { ...prev, user };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo<AuthContextType>(() => ({
    tokenData,
    token: tokenData?.accessToken,
    isAdmin: tokenData?.user.role === "ADMIN",
    async login(email, password) {
      const data = await apiLogin({ email, password });
      persist(data);
    },
    async register(payload) {
      const data = await apiRegister(payload);
      persist(data);
    },
    async logout() {
      try {
        if (tokenData?.accessToken) {
          await apiLogout(tokenData.accessToken);
        }
      } catch (error) {
        const status = (error as { status?: number })?.status;
        if (status !== 401 && status !== 403) {
          throw error;
        }
      } finally {
        persist(null);
      }
    },
    updateCurrentUser,
  }), [tokenData, updateCurrentUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}