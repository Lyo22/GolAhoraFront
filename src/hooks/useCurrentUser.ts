
import { useQuery } from "@tanstack/react-query";
import { api } from "@/services/api";
import { useAuth } from "@clerk/nextjs";
import { ApiResponse, Usuario } from "@/types";



export function useCurrentUser() {
  const { userId } = useAuth();

  return useQuery({
    queryKey: ["current-user", userId],
    enabled: !!userId,
    queryFn: async () => {
      const response = await api.get<ApiResponse<Usuario>>(
        `/usuario/clerk/${userId}`
      );
      return response.data;
    },
    retry: false,
  });
}

