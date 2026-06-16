import { api, handleApiError } from "@/services/api";
import type { Reserva, PaginatedResponse, ReservaStatus, ApiResponse } from "@/types";

export const reservasService = {
  getAll: async (): Promise<Reserva[]> => {
    try {
      const response = await api.get<Reserva[]>(
        `/reserva`
      );

      console.log(response)
      return response.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getById: async (id: string): Promise<Reserva> => {
    try {
      const response = await api.get<ApiResponse<Reserva>>(`/reservas/${id}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getReservaActiva: async (idCancha: string): Promise<Reserva> => {
    try {
      const response = await api.get<ApiResponse<Reserva>>(`/reserva?cancha=${idCancha}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getUserReservas: async (userId: string, page = 1, limit = 10): Promise<PaginatedResponse<Reserva>> => {
    try {
      const response = await api.get<ApiResponse<PaginatedResponse<Reserva>>>(
        `/usuarios/${userId}/reservas?page=${page}&limit=${limit}`
      );
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getReservasCancha: async (canchaId: string): Promise<PaginatedResponse<Reserva>> => {
    try {
      const response = await api.get<ApiResponse<PaginatedResponse<Reserva>>>(
        `/reserva/cancha/${canchaId}`
      );
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  create: async (data: Partial<Reserva>): Promise<Reserva> => {
    try {
      const response = await api.post<Reserva>("/reserva", data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  update: async (id: string, data: Partial<Reserva>): Promise<Reserva> => {
    try {
      const response = await api.put<Reserva>(`/reservas/${id}`, data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  cancel: async (id: string): Promise<Reserva> => {
    try {
      const response = await api.patch<Reserva>(`/reservas/${id}/cancel`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getByStatus: async (status: ReservaStatus, page = 1, limit = 10): Promise<PaginatedResponse<Reserva>> => {
    try {
      const response = await api.get<ApiResponse<PaginatedResponse<Reserva>>>(
        `/reservas?status=${status}&page=${page}&limit=${limit}`
      );
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  checkDisponibilidad: async (chanchaId: string, fecha: string): Promise<string[]> => {
    try {
      const response = await api.get<ApiResponse<string[]>>(
        `/canchas/${chanchaId}/disponibilidad?fecha=${fecha}`
      );
      return response.data.data || [];
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
