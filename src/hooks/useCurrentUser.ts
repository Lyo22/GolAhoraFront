
import { useQuery } from "@tanstack/react-query";
import { api } from "@/services/api";
import { useAuth } from "@clerk/nextjs";
import { Usuario } from "@/types";

export  function useCurrentUser() {
  const { userId } = useAuth();

  return useQuery({
    queryKey: ["current-user", userId],
    enabled: !!userId,
    queryFn: async () => {
      const response = await api.get<Usuario>(
        `/usuario/clerk/${userId}`
      );
     console.log("useCurrentUser response:", response.data);
      return response.data!;
    },
    retry: false,
  });
}

