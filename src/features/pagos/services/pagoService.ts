import { api, handleApiError } from "@/services/api";
import type { Pago, PaginatedResponse, ApiResponse } from "@/types";

export const pagosService = {
  getAll: async (page = 1, limit = 10): Promise<PaginatedResponse<Pago>> => {
    try {
      const response = await api.get<ApiResponse<PaginatedResponse<Pago>>>(
        `/pagos?page=${page}&limit=${limit}`
      );
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getById: async (id: string): Promise<Pago> => {
    try {
      const response = await api.get<ApiResponse<Pago>>(`/pagos/${id}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getByReserva: async (reservaId: string): Promise<Pago[]> => {
    try {
      const response = await api.get<ApiResponse<Pago[]>>(`/reservas/${reservaId}/pagos`);
      return response.data.data || [];
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getByUsuario: async (usuarioId: string, page = 1, limit = 10): Promise<PaginatedResponse<Pago>> => {
    try {
      const response = await api.get<ApiResponse<PaginatedResponse<Pago>>>(
        `/usuarios/${usuarioId}/pagos?page=${page}&limit=${limit}`
      );
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  create: async (data: Partial<Pago>): Promise<Pago> => {
    try {
      const response = await api.post<Pago>("/pagos", data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  update: async (id: string, data: Partial<Pago>): Promise<Pago> => {
    try {
      const response = await api.put<Pago>(`/pagos/${id}`, data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  cancel: async (id: string): Promise<Pago> => {
    try {
      const response = await api.patch<Pago>(`/pagos/${id}/cancel`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  processPayment: async (id: string, metodoPago: string): Promise<{ success: boolean; transactionId: string }> => {
    try {
      const response = await api.post<{ success: boolean; transactionId: string }>(`/pagos/${id}/process`, { metodoPago });
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
