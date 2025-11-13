import type { PropsWithChildren } from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { hashSHA256 } from "@/lib/crypto";
import { verifyCredential } from "@/lib/credential-store";

type AuthUser = {
  identifier: string;
};

type LoginOptions = {
  remember?: boolean;
};

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (identifier: string, password: string, options?: LoginOptions) => Promise<void>;
  logout: () => void;
};

const STORAGE_KEY = "sixsoft.auth.user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const readStoredUser = (): AuthUser | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const persisted = localStorage.getItem(STORAGE_KEY);
    if (persisted) {
      const parsed = JSON.parse(persisted) as AuthUser & { email?: string };
      if (parsed?.identifier) {
        return parsed;
      }
      if (parsed?.email) {
        return { identifier: parsed.email };
      }
    }
  } catch (error) {
    console.warn("Unable to read auth user from localStorage", error);
  }

  try {
    const sessionPersisted = sessionStorage.getItem(STORAGE_KEY);
    if (sessionPersisted) {
      const parsed = JSON.parse(sessionPersisted) as AuthUser & { email?: string };
      if (parsed?.identifier) {
        return parsed;
      }
      if (parsed?.email) {
        return { identifier: parsed.email };
      }
    }
  } catch (error) {
    console.warn("Unable to read auth user from sessionStorage", error);
  }

  return null;
};

const persistUser = (user: AuthUser | null, remember = true) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Unable to clear auth user from localStorage", error);
  }

  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Unable to clear auth user from sessionStorage", error);
  }

  if (!user) {
    return;
  }

  try {
    const payload = JSON.stringify(user);
    if (remember) {
      localStorage.setItem(STORAGE_KEY, payload);
    } else {
      sessionStorage.setItem(STORAGE_KEY, payload);
    }
  } catch (error) {
    console.warn("Unable to persist auth user", error);
  }
};

const getEnv = (key: string) => import.meta.env[key] as string | undefined;

const getFallbackCredential = () => {
  const email = getEnv("VITE_AUTH_EMAIL")?.trim();
  const password = getEnv("VITE_AUTH_PASSWORD")?.trim();
  const passwordHash = getEnv("VITE_AUTH_PASSWORD_HASH")?.trim();

  if (!email || (!password && !passwordHash)) {
    return null;
  }

  return { email, password, passwordHash };
};

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const syncUser = () => setUser(readStoredUser());
    syncUser();

    if (typeof window !== "undefined") {
      window.addEventListener("storage", syncUser);
      return () => window.removeEventListener("storage", syncUser);
    }

    return () => undefined;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    persistUser(null);
  }, []);

  const login = useCallback(
    async (identifier: string, password: string, options?: LoginOptions) => {
      const endpoint = getEnv("VITE_AUTH_ENDPOINT")?.trim();
      setIsLoading(true);
      try {
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: identifier, password }),
          });

          if (!response.ok) {
            const message = await response
              .json()
              .catch(() => ({ message: "Invalid credentials" }));
            throw new Error(message?.message ?? "Invalid credentials");
          }

          const payload = await response.json().catch(() => ({}));
          const resolvedUser: AuthUser = {
            identifier: payload?.email ?? identifier,
          };
          setUser(resolvedUser);
          persistUser(resolvedUser, options?.remember ?? true);
          return;
        }

        const isCustomCredential = await verifyCredential(identifier, password);
        if (isCustomCredential) {
          const resolvedUser: AuthUser = { identifier };
          setUser(resolvedUser);
          persistUser(resolvedUser, options?.remember ?? true);
          return;
        }

        const fallbackCredential = getFallbackCredential();
        if (!fallbackCredential) {
          throw new Error("Authentication is not configured.");
        }

        const { password: expectedPassword, passwordHash, email: expectedEmail } =
          fallbackCredential;

        if (identifier.trim().toLowerCase() !== expectedEmail.trim().toLowerCase()) {
          throw new Error("Invalid email or password.");
        }

        if (passwordHash) {
          const computedHash = await hashSHA256(password);
          if (computedHash !== passwordHash) {
            throw new Error("Invalid email or password.");
          }
        } else if (expectedPassword && password !== expectedPassword) {
          throw new Error("Invalid email or password.");
        }

        const resolvedUser: AuthUser = { identifier: expectedEmail };
        setUser(resolvedUser);
        persistUser(resolvedUser, options?.remember ?? true);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
    }),
    [user, isLoading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
