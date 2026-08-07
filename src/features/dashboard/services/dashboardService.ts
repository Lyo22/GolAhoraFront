import { api, handleApiError } from "@/services/api";
import type { DashboardMetrics, ApiResponse } from "@/types";

export interface DashboardData {
  metrics: DashboardMetrics;
  reservasPorDia: Array<{ fecha: string; reservas: number }>;
  ingresosMensuales: Array<{ mes: string; ingresos: number }>;
  ocupacionPorCancha: Array<{ cancha: string; ocupacion: number }>;
  metodosPago: Array<{ metodo: string; cantidad: number }>;
}

export const dashboardService = {
  getMetrics: async (): Promise<DashboardMetrics> => {
    try {
      const response = await api.get<ApiResponse<DashboardMetrics>>("/dashboard/metrics");
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getDashboardData: async (): Promise<DashboardData> => {
    try {
      const response = await api.get<ApiResponse<DashboardData>>("/dashboard");
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getReservasPorDia: async (startDate: string, endDate: string) => {
    try {
      const response = await api.get<ApiResponse<any>>(
        `/dashboard/reservas-por-dia?startDate=${startDate}&endDate=${endDate}`
      );
      return response.data.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getIngresosMensuales: async (mes: number, año: number) => {
    try {
      const response = await api.get<ApiResponse<any>>(
        `/dashboard/ingresos-mensuales?mes=${mes}&año=${año}`
      );
      return response.data.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getOcupacionPorCancha: async () => {
    try {
      const response = await api.get<ApiResponse<any>>("/dashboard/ocupacion-por-cancha");
      return response.data.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getMetodosPago: async () => {
    try {
      const response = await api.get<ApiResponse<any>>("/dashboard/metodos-pago");
      return response.data.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
