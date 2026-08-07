"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { equipoService } from "@/features/equipos/services/equipoService";
import type { Equipo } from "@/types";
import { toast } from "sonner";

const keys = {
  all: ["equipos"] as const,
  byId: (id: string) => ["equipos", id] as const,
};

export function useEquipos() {
  return useQuery({
    queryKey: keys.all,
    queryFn: () => equipoService.getAll(),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

export function useEquipo(id: string) {
  return useQuery({
    queryKey: keys.byId(id),
    queryFn: () => equipoService.getById(id),
    enabled: !!id,
    staleTime: 30_000,
  });
}

export function useEquiposByUsuario(userId: string) {
  return useQuery({
    queryKey: ["equipos", "usuario", userId],
    queryFn: () => equipoService.getByUsuario(userId),
    enabled: !!userId,
    staleTime: 30_000,
  });
}

export function useCreateEquipo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Equipo>) => equipoService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      toast.success("Equipo registrado correctamente");
    },
    onError: () => {
      toast.error("Error al registrar el equipo");
    },
  });
}

export function useUpdateEquipo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Equipo> }) =>
      equipoService.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: keys.all });
      const previous = queryClient.getQueryData<Equipo[]>(keys.all);
      if (previous) {
        queryClient.setQueryData<Equipo[]>(
          keys.all,
          previous.map((e) => (e.id === id ? { ...e, ...data } : e)),
        );
      }
      return { previous };
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      queryClient.invalidateQueries({ queryKey: keys.byId(id) });
      toast.success("Equipo actualizado");
    },
    onError: (_err, { id }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(keys.all, context.previous);
      }
      toast.error("Error al actualizar el equipo");
    },
  });
}

export function useDeleteEquipo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => equipoService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      toast.success("Equipo eliminado");
    },
    onError: () => {
      toast.error("Error al eliminar el equipo");
    },
  });
}
