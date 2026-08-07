"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { competenciaService } from "@/features/competencias/services/competenciaService";
import type { Competencia } from "@/types";
import { toast } from "sonner";

const keys = {
  all: ["competencias"] as const,
  byId: (id: string) => ["competencias", id] as const,
  fixture: (id: string) => ["competencias", id, "fixture"] as const,
};

export function useCompetencias() {
  return useQuery({
    queryKey: keys.all,
    queryFn: () => competenciaService.getAll(),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

export function useCompetencia(id: string) {
  return useQuery({
    queryKey: keys.byId(id),
    queryFn: () => competenciaService.getById(id),
    enabled: !!id,
    staleTime: 30_000,
  });
}

export function useFixture(id: string) {
  return useQuery({
    queryKey: keys.fixture(id),
    queryFn: () => competenciaService.getFixture(id),
    enabled: !!id,
    staleTime: 30_000,
  });
}

export function useCreateCompetencia() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Competencia>) => competenciaService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      toast.success("Competencia creada correctamente");
    },
    onError: () => {
      toast.error("Error al crear la competencia");
    },
  });
}

export function useUpdateCompetencia() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Competencia> }) =>
      competenciaService.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: keys.all });
      const previous = queryClient.getQueryData<Competencia[]>(keys.all);
      if (previous) {
        queryClient.setQueryData<Competencia[]>(
          keys.all,
          previous.map((c) => (c.id === id ? { ...c, ...data } : c)),
        );
      }
      return { previous };
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      queryClient.invalidateQueries({ queryKey: keys.byId(id) });
      toast.success("Competencia actualizada");
    },
    onError: (_err, { id }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(keys.all, context.previous);
      }
      toast.error("Error al actualizar la competencia");
    },
  });
}

export function useDeleteCompetencia() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => competenciaService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      toast.success("Competencia eliminada");
    },
    onError: () => {
      toast.error("Error al eliminar la competencia");
    },
  });
}

export function useInscribirEquipo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, idEquipo }: { id: string; idEquipo: string }) =>
      competenciaService.inscribirEquipo(id, idEquipo),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: keys.byId(id) });
      toast.success("Equipo inscripto correctamente");
    },
    onError: () => {
      toast.error("Error al inscribir el equipo");
    },
  });
}

export function useEliminarEquipo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, idEquipo }: { id: string; idEquipo: string }) =>
      competenciaService.eliminarEquipo(id, idEquipo),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: keys.byId(id) });
      toast.success("Equipo eliminado de la competencia");
    },
    onError: () => {
      toast.error("Error al eliminar el equipo");
    },
  });
}

export function useGenerarFixture() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => competenciaService.generarFixture(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: keys.byId(id) });
      queryClient.invalidateQueries({ queryKey: keys.fixture(id) });
      toast.success("Fixture generado correctamente");
    },
    onError: () => {
      toast.error("Error al generar el fixture");
    },
  });
}
