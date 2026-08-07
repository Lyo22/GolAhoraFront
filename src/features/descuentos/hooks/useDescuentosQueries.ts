"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { descuentoService } from "@/features/descuentos/services/descuentoService";
import { toast } from "sonner";
import type { Descuento } from "@/types";

const keys = {
  all: ["descuentos"] as const,
  byId: (id: string) => ["descuentos", id] as const,
};

export function useDescuentos() {
  return useQuery({
    queryKey: keys.all,
    queryFn: () => descuentoService.getAll(),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

export function useDescuentoByCode(code:string) {
  return useQuery({
    queryKey:["descuento", code],
    queryFn: () => descuentoService.getByCode(code),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

export function useCreateDescuento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Descuento>) => descuentoService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      toast.success("Descuento creado correctamente");
    },
    onError: () => {
      toast.error("Error al crear el descuento");
    },
  });
}

export function useUpdateDescuento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Descuento> }) =>
      descuentoService.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: keys.all });
      const previous = queryClient.getQueryData<Descuento[]>(keys.all);
      if (previous) {
        queryClient.setQueryData<Descuento[]>(
          keys.all,
          previous.map((d) => (d.id === id ? { ...d, ...data } : d)),
        );
      }
      return { previous };
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      queryClient.invalidateQueries({ queryKey: keys.byId(id) });
      toast.success("Descuento actualizado");
    },
    onError: (_err, { id }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(keys.all, context.previous);
      }
      toast.error("Error al actualizar el descuento");
    },
  });
}

export function useValidateDescuentoCode() {
  return useMutation({
    mutationFn: (code: string) => descuentoService.getByCode(code),
  });
}

export function useCancelarDescuento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => descuentoService.cancelar(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
      toast.success("Descuento cancelado");
    },
    onError: () => {
      toast.error("Error al cancelar el descuento");
    },
  });
}
