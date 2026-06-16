"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { reservasService } from "@/features/reservas/services/reservaService";
import type { Reserva, ReservaStatus } from "@/types";

export function useReservas() {
  return useQuery({
    queryKey: ["reservas"],
    queryFn: () => reservasService.getAll(),
  });
}

export function useReserva(id: string) {
  return useQuery({
    queryKey: ["reserva", "cancha", id],
    queryFn: () => reservasService.getReservaActiva(id),
    enabled: !!id,
  });
}

export function useReservaCancha(id: string) {
  return useQuery({
    queryKey: ["reservas", id],
    queryFn: () => reservasService.getById(id),
    enabled: !!id,
  });
}

export function useReservasCancha(idCancha: string) {
  return useQuery({
    queryKey: ["reservas", "cancha",  idCancha],
    queryFn: () => reservasService.getReservasCancha(idCancha),
    enabled: !!idCancha,
  });
}

export function useUserReservas(userId: string, page = 1, limit = 10) {
  return useQuery({
    queryKey: ["reservas", "user", userId, { page, limit }],
    queryFn: () => reservasService.getUserReservas(userId, page, limit),
    enabled: !!userId,
  });
}

export function useReservasByStatus(status: ReservaStatus, page = 1, limit = 10) {
  return useQuery({
    queryKey: ["reservas", "status", status, { page, limit }],
    queryFn: () => reservasService.getByStatus(status, page, limit),
  });
}

export function useCheckDisponibilidad(chanchaId: string, fecha: string) {
  return useQuery({
    queryKey: ["disponibilidad", chanchaId, fecha],
    queryFn: () => reservasService.checkDisponibilidad(chanchaId, fecha),
    enabled: !!chanchaId && !!fecha,
    staleTime: 1000 * 60,
  });
}

export function useCreateReserva() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Reserva>) => reservasService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reservas"] });
      queryClient.invalidateQueries({ queryKey: ["disponibilidad"] });
    },
  });
}

export function useUpdateReserva() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Reserva> }) =>
      reservasService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["reservas"] });
      queryClient.invalidateQueries({ queryKey: ["reservas", id] });
    },
  });
}

export function useCancelReserva() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => reservasService.cancel(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["reservas"] });
      queryClient.invalidateQueries({ queryKey: ["reservas", id] });
    },
  });
}
