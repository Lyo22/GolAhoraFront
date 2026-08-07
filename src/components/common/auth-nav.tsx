"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { Loader, LogOut, User, ChevronDown } from "lucide-react";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";

export function AuthNav() {
  const { isLoaded, isSignedIn, signOut } = useAuth();
  const { data: userData } = useCurrentUser();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  if (!isLoaded) {
    return (
      <div className="flex items-center gap-2">
        <Loader className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  if (!isSignedIn || !userData) {
    return (
      <div className="flex gap-4">
        <Button nativeButton variant="ghost">
          <Link href="/auth/sign-in">Iniciar Sesión</Link>
        </Button>
        <Button nativeButton>
          <Link href="/auth/sign-up">Registrarse</Link>
        </Button>
      </div>
    );
  } else {
  const user = userData;
  const initials = user?.nombre
    ? user.nombre
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.slice(0, 2).toUpperCase() ?? "?";

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <Avatar size="sm">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <span className="hidden sm:inline">
          {user?.nombre ?? user?.email}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-56 origin-top-right animate-in fade-in zoom-in-95 rounded-xl border border-border bg-card py-1 shadow-xl">
          <div className="border-b border-border px-4 py-3">
            <p className="text-sm font-bold text-foreground">
              {user?.nombre ?? "Usuario"}
            </p>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>

          <Link
            href="/perfil"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
          >
            <User className="h-4 w-4 text-muted-foreground" />
            Mi Perfil
          </Link>

          <button
            onClick={() => {
              setOpen(false);
              signOut();
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-destructive transition-colors hover:bg-destructive/10"
          >
            <LogOut className="h-4 w-4" />
            Cerrar Sesión
          </button>
        </div>
      )}
    </div>
  );



  }


}
