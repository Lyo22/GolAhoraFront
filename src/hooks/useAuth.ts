"use client";

import { useCallback, useEffect, useState } from "react";
import { TOKEN_KEY, USER_KEY, REFRESH_TOKEN_KEY } from "@/constants";
import type { AuthUser } from "@/types";

export const useAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = () => {
      try {
        if (typeof window !== "undefined") {
          const storedUser = localStorage.getItem(USER_KEY);
          const token = localStorage.getItem(TOKEN_KEY);
          if (storedUser && token) {
            setUser(JSON.parse(storedUser));
          }
        }
      } catch (err) {
        setError("Error loading user");
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const logout = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
    setUser(null);
  }, []);

  const isAuthenticated = !!user && !!localStorage.getItem(TOKEN_KEY);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    logout,
    setUser,
  };
};

export const useLocalStorage = <T,>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      try {
        const item = window.localStorage.getItem(key);
        if (item) {
          setStoredValue(JSON.parse(item));
        }
      } catch (error) {
        console.error(error);
      }
    }
  }, [key, isClient]);

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (isClient) {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue] as const;
};
