"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { reciboService } from "@/features/recibos/services/reciboService";
import type { Recibo } from "@/types";
import { toast } from "sonner";

const keys = {
  all: ["recibos"] as const,
  byId: (id: string) => ["recibos", id] as const,
};

export function useRecibos() {
  return useQuery({
    queryKey: keys.all,
    queryFn: () => reciboService.getAll(),
    staleTime: 30_000,
  });
}

export function useRecibo(id: string) {
  return useQuery({
    queryKey: keys.byId(id),
    queryFn: () => reciboService.getById(id),
    enabled: !!id,
    staleTime: 30_000,
  });
}

export function useCreateRecibo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Recibo>) => reciboService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
    },
    onError: () => {
      toast.error("Error al generar el recibo");
    },
  });
}
