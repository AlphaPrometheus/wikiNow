"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  OperatorUser,
  getStoredUser,
  setStoredTokens,
  setStoredUser,
} from "@/lib/api";

interface AuthContextValue {
  user: OperatorUser | null;
  setSession: (user: OperatorUser, tokens: { access: string; refresh: string }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside QueryProvider");
  }
  return ctx;
}

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  const [user, setUser] = useState<OperatorUser | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  const setSession = (
    nextUser: OperatorUser,
    tokens: { access: string; refresh: string }
  ) => {
    setStoredTokens(tokens);
    setStoredUser(nextUser);
    setUser(nextUser);
  };

  const logout = () => {
    setStoredTokens(null);
    setStoredUser(null);
    setUser(null);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <AuthContext.Provider value={{ user, setSession, logout }}>
        {children}
      </AuthContext.Provider>
    </QueryClientProvider>
  );
}
