"use client";

import { useCurrentUser } from "@/hooks/useCurrentUser";

import { useRouter } from "next/navigation";


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const router = useRouter();
  const {
    data: user,
    isLoading,
    isError,
  } = useCurrentUser();

  // useEffect(() => {
  //   if (!isLoading) {
  //     if (isError || user?.data?.data?.rol  !== "ADMIN") {
  //       router.replace("/");
  //     }
  //   }
  // }, [isLoading, isError, user, router]);

  // if (isLoading) {
  //   return <div>Cargando...</div>;
  // }

  // if (isError || user?.data?.data?.rol !== "ADMIN") {
  //   return null;
  // }

  return <>{children}</>;
}