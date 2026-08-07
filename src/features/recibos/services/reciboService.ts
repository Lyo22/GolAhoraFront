import { api, handleApiError } from "@/services/api";
import type { Recibo, ApiResponse } from "@/types";

export const reciboService = {
  getAll: async (): Promise<Recibo[]> => {
    try {
      const response = await api.get<ApiResponse<Recibo[]>>("/api/v1/recibos");
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getById: async (id: string): Promise<Recibo> => {
    try {
      const response = await api.get<ApiResponse<Recibo>>(`/api/v1/recibos/${id}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  create: async (data: Partial<Recibo>): Promise<Recibo> => {
    try {
      const response = await api.post<Recibo>("/api/v1/recibos", data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
