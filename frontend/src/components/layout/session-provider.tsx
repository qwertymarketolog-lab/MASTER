"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { DemoAccount, DemoSession } from "@/types";
import {
  clearDemoSession,
  createDemoSession,
  loadDemoSession,
  saveDemoSession,
} from "@/lib/demo/session";

interface SessionContextValue {
  session: DemoSession | null;
  /** true, пока сессия читается из хранилища демо-режима. */
  loading: boolean;
  signIn: (account: DemoAccount) => void;
  signOut: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<DemoSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Восстановление демо-сессии: localStorage используется только как
    // демо-хранилище и НЕ трактуется как серверная аутентификация.
    setSession(loadDemoSession());
    setLoading(false);
  }, []);

  const signIn = useCallback((account: DemoAccount) => {
    const next = createDemoSession(account);
    saveDemoSession(next);
    setSession(next);
  }, []);

  const signOut = useCallback(() => {
    clearDemoSession();
    setSession(null);
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({ session, loading, signIn, signOut }),
    [session, loading, signIn, signOut],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useDemoSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error("useDemoSession должен использоваться внутри SessionProvider");
  }
  return ctx;
}
