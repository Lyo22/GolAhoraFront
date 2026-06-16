"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";
import type { UserRole } from "@/types";

export function useClerkAuth() {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user } = useUser();
  const router = useRouter();

  const getJWTToken = useCallback(async () => {
    try {
      return await getToken();
    } catch (error) {
      console.error("Error getting JWT token:", error);
      return null;
    }
  }, [getToken]);

  const getUserRole = useCallback((): UserRole => {
    const role = user?.publicMetadata?.role as UserRole;
    return role || "CLIENTE";
  }, [user?.publicMetadata]);

  const isAdmin = useCallback(() => {
    return getUserRole() === "ADMIN";
  }, [getUserRole]);

  const isEmployee = useCallback(() => {
    return getUserRole() === "EMPLEADO";
  }, [getUserRole]);

  const isClient = useCallback(() => {
    return getUserRole() === "CLIENTE";
  }, [getUserRole]);

  const requireAuth = useCallback(
    (callback?: () => void) => {
      if (!isSignedIn) {
        router.push("/auth/sign-in");
      } else if (callback) {
        callback();
      }
    },
    [isSignedIn, router]
  );

  const requireRole = useCallback(
    (role: UserRole, callback?: () => void) => {
      if (!isSignedIn) {
        router.push("/auth/sign-in");
      } else if (getUserRole() !== role) {
        router.push("/unauthorized");
      } else if (callback) {
        callback();
      }
    },
    [isSignedIn, getUserRole, router]
  );

  return {
    isLoaded,
    isSignedIn,
    user,
    getJWTToken,
    getUserRole,
    isAdmin,
    isEmployee,
    isClient,
    requireAuth,
    requireRole,
  };
}
