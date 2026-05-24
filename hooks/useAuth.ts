"use client";

import { startTransition, useCallback, useEffect, useState } from "react";

type User = {
  name: string;
  mode: "guest" | "member";
};

const storageKey = "techbazaar-user";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = window.localStorage.getItem(storageKey);
    if (savedUser) {
      startTransition(() => {
        setUser(JSON.parse(savedUser) as User);
      });
    }
  }, []);

  const login = useCallback((name: string) => {
    const nextUser: User = { name, mode: "member" };
    window.localStorage.setItem(storageKey, JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const continueAsGuest = useCallback(() => {
    const nextUser: User = { name: "Guest Explorer", mode: "guest" };
    window.localStorage.setItem(storageKey, JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(storageKey);
    setUser(null);
  }, []);

  return { user, login, continueAsGuest, logout };
}
