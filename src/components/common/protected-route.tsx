"use client";

import { useClerkAuth } from "@/hooks/useClerkAuth";
import { Loader } from "lucide-react";
import { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: "ADMIN" | "EMPLEADO" | "CLIENTE";
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { isLoaded, isSignedIn, getUserRole } = useClerkAuth();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Acceso Denegado</h1>
          <p className="text-gray-600 mb-6">Por favor inicia sesión para continuar</p>
          <a href="/auth/sign-in" className="btn-primary">
            Ir a Iniciar Sesión
          </a>
        </div>
      </div>
    );
  }

  if (requiredRole && getUserRole() !== requiredRole) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Acceso Denegado</h1>
          <p className="text-gray-600 mb-6">No tienes permiso para acceder a esta página</p>
          <a href="/" className="btn-primary">
            Volver al Inicio
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
