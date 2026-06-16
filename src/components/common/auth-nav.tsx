"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { Loader } from "lucide-react";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Button } from "../ui/button";

export function AuthNav() {
  const { isLoaded, isSignedIn } = useAuth();

  const { data: userData } = useCurrentUser();

  if (!isLoaded) {
    return (
      <div className="flex items-center gap-2">
        <Loader className="w-5 h-5 animate-spin" />
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="flex gap-4">
        <Button
          nativeButton={true}
          variant={"ghost"}
          children={<Link href="/auth/sign-in" className="" >Iniciar Sesión</Link>}
        />
        <Button
          nativeButton={true}
          children={<Link href="/auth/sign-up" >Registrarse</Link>}
        />

      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-medium text-gray-700">
        {userData?.data?.nombre || userData?.data?.email}
      </span>
      <UserButton
        appearance={{
          elements: {
            avatarBox: "w-9 h-9",
          },
        }}
      />
    </div>
  );
}
