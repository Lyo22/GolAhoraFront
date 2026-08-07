import { api, handleApiError } from "@/services/api";
import type { Descuento, ApiResponse } from "@/types";

export const descuentoService = {
  getAll: async (): Promise<Descuento[]> => {
    try {
      const response = await api.get<ApiResponse<Descuento[]>>("/api/v1/descuentos");
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

    getByCode: async (code: string): Promise<Descuento> => {
    try {
      const response = await api.get<ApiResponse<Descuento>>(`/api/v1/descuento/${code}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
  create: async (data: Partial<Descuento>): Promise<Descuento> => {
    try {
      const response = await api.post<Descuento>("/api/v1/descuentos", data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  update: async (id: string, data: Partial<Descuento>): Promise<Descuento> => {
    try {
      const response = await api.put<Descuento>(`/api/v1/descuentos/${id}`, data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  cancelar: async (id: string): Promise<Descuento> => {
    try {
      const response = await api.put<Descuento>(`/api/v1/descuentos/cancelar`, { id });
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
