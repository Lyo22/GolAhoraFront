"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { asistenciaService } from "@/features/asistencias/services/asistenciaService";
import type { Asistencia } from "@/types";
import { toast } from "sonner";

const keys = {
  all: ["asistencias"] as const,
  byActividad: (actividadId: string) => ["asistencias", "actividad", actividadId] as const,
  byId: (id: string) => ["asistencias", id] as const,
};

export function useAsistencias(actividadId?: string) {
  return useQuery({
    queryKey: actividadId ? keys.byActividad(actividadId) : keys.all,
    queryFn: () => asistenciaService.getAll(actividadId),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

export function useAsistencia(id: string) {
  return useQuery({
    queryKey: keys.byId(id),
    queryFn: () => asistenciaService.getById(id),
    enabled: !!id,
    staleTime: 30_000,
  });
}

export function useCreateAsistencia() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Asistencia>) => asistenciaService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      toast.success("Asistencia registrada");
    },
    onError: () => {
      toast.error("Error al registrar la asistencia");
    },
  });
}

export function useUpdateAsistencia() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Asistencia> }) =>
      asistenciaService.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: keys.all });
      const previous = queryClient.getQueryData<Asistencia[]>(keys.all);
      if (previous) {
        queryClient.setQueryData<Asistencia[]>(
          keys.all,
          previous.map((a) => (a.id === id ? { ...a, ...data } : a)),
        );
      }
      return { previous };
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      queryClient.invalidateQueries({ queryKey: keys.byId(id) });
    },
    onError: (_err, { id }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(keys.all, context.previous);
      }
      toast.error("Error al actualizar la asistencia");
    },
  });
}

export function useDeleteAsistencia() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => asistenciaService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      toast.success("Asistencia eliminada");
    },
    onError: () => {
      toast.error("Error al eliminar la asistencia");
    },
  });
}
