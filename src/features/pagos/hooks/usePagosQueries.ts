"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { pagosService } from "@/features/pagos/services/pagoService";
import type { Pago } from "@/types";

export function usePagos(page = 1, limit = 10) {
  return useQuery({
    queryKey: ["pagos", { page, limit }],
    queryFn: () => pagosService.getAll(page, limit),
  });
}

export function usePago(id: string) {
  return useQuery({
    queryKey: ["pagos", id],
    queryFn: () => pagosService.getById(id),
    enabled: !!id,
  });
}

export function usePagosByReserva(reservaId: string) {
  return useQuery({
    queryKey: ["pagos", "reserva", reservaId],
    queryFn: () => pagosService.getByReserva(reservaId),
    enabled: !!reservaId,
  });
}

export function usePagosByUsuario(usuarioId: string, page = 1, limit = 10) {
  return useQuery({
    queryKey: ["pagos", "usuario", usuarioId, { page, limit }],
    queryFn: () => pagosService.getByUsuario(usuarioId, page, limit),
    enabled: !!usuarioId,
  });
}

export function useCreatePago() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Pago>) => pagosService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pagos"] });
    },
  });
}

export function useUpdatePago() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Pago> }) =>
      pagosService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["pagos"] });
      queryClient.invalidateQueries({ queryKey: ["pagos", id] });
    },
  });
}

export function useCancelPago() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => pagosService.cancel(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pagos"] });
    },
  });
}

export function useProcessPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, metodoPago }: { id: string; metodoPago: string }) =>
      pagosService.processPayment(id, metodoPago),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pagos"] });
    },
  });
}
