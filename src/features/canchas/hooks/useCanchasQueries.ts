"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { canchasService } from "@/features/canchas/services/canchaSService";
import type { Cancha } from "@/types";
import { toast } from "sonner";

const canchasKeys = {
  all: ["canchas"] as const,
  byId: (id: string) => ["cancha", id] as const,
  search: (query: string) => ["cancha", "search", query] as const,
};

export function useCanchas() {
  return useQuery({
    queryKey: canchasKeys.all,
    queryFn: () => canchasService.getAll(),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}


export function useTipoCanchas() {
  return useQuery({
    queryKey: ["tipoCanchas"],
    queryFn: () => canchasService.getAllTipoCancha(),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}



export function useCancha(id: string) {
  return useQuery({
    queryKey: canchasKeys.byId(id),
    queryFn: () => canchasService.getById(id),
    enabled: !!id,
    staleTime: 30_000,
  });
}

export function useSearchCanchas(query: string) {
  return useQuery({
    queryKey: canchasKeys.search(query),
    queryFn: () => canchasService.search(query),
    enabled: query.length > 0,
  });
}

export function useCreateCancha() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Cancha>) => canchasService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: canchasKeys.all });
      toast.success("Cancha creada correctamente");
    },
    onError: () => {
      toast.error("Error al crear la cancha");
    },
  });
}

export function useUpdateCancha() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Cancha> }) =>
      canchasService.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: canchasKeys.all });
      const previous = queryClient.getQueryData<Cancha[]>(canchasKeys.all);
      if (previous) {
        queryClient.setQueryData<Cancha[]>(
          canchasKeys.all,
          previous.map((c) => (c.id === id ? { ...c, ...data } : c)),
        );
      }
      return { previous };
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: canchasKeys.all });
      queryClient.invalidateQueries({ queryKey: canchasKeys.byId(id) });
    },
    onError: (_err, { id }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(canchasKeys.all, context.previous);
      }
    },
  });
}

export function useDeleteCancha() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => canchasService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: canchasKeys.all });
      toast.success("Cancha eliminada");
    },
    onError: () => {
      toast.error("Error al eliminar la cancha");
    },
  });
}
