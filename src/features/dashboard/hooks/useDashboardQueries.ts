"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/features/dashboard/services/dashboardService";

export function useDashboardMetrics() {
  return useQuery({
    queryKey: ["dashboard", "metrics"],
    queryFn: () => dashboardService.getMetrics(),
    refetchInterval: 1000 * 60 * 5,
  });
}

export function useDashboardData() {
  return useQuery({
    queryKey: ["dashboard", "full"],
    queryFn: () => dashboardService.getDashboardData(),
    refetchInterval: 1000 * 60 * 5,
  });
}

export function useReservasPorDia(startDate: string, endDate: string) {
  return useQuery({
    queryKey: ["dashboard", "reservas-por-dia", startDate, endDate],
    queryFn: () => dashboardService.getReservasPorDia(startDate, endDate),
    enabled: !!startDate && !!endDate,
  });
}

export function useIngresosMensuales(mes: number, año: number) {
  return useQuery({
    queryKey: ["dashboard", "ingresos-mensuales", mes, año],
    queryFn: () => dashboardService.getIngresosMensuales(mes, año),
    enabled: !!mes && !!año,
  });
}

export function useOcupacionPorCancha() {
  return useQuery({
    queryKey: ["dashboard", "ocupacion-por-cancha"],
    queryFn: () => dashboardService.getOcupacionPorCancha(),
  });
}

export function useMetodosPago() {
  return useQuery({
    queryKey: ["dashboard", "metodos-pago"],
    queryFn: () => dashboardService.getMetodosPago(),
  });
}
