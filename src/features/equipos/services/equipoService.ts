import { api, handleApiError } from "@/services/api";
import type { Equipo, ApiResponse } from "@/types";

export const equipoService = {
  getAll: async (): Promise<Equipo[]> => {
    try {
      const response = await api.get<ApiResponse<Equipo[]>>("/api/v1/equipo");
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getById: async (id: string): Promise<Equipo> => {
    try {
      const response = await api.get<ApiResponse<Equipo>>(`/api/v1/equipo/${id}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  create: async (data: Partial<Equipo>): Promise<Equipo> => {
    try {
      const response = await api.post<Equipo>("/api/v1/equipo", data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  update: async (id: string, data: Partial<Equipo>): Promise<Equipo> => {
    try {
      const response = await api.put<Equipo>(`/api/v1/equipo/${id}`, data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await api.delete(`/api/v1/equipo/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getByUsuario: async (userId: string): Promise<Equipo[]> => {
    try {
      const response = await api.get<ApiResponse<Equipo[]>>(`/api/v1/equipo?usuarioId=${userId}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
