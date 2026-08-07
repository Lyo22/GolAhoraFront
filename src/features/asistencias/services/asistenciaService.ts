import { api, handleApiError } from "@/services/api";
import type { Asistencia, ApiResponse } from "@/types";

export const asistenciaService = {
  getAll: async (actividadId?: string): Promise<Asistencia[]> => {
    try {
      const params = actividadId ? `?actividadId=${actividadId}` : "";
      const response = await api.get<ApiResponse<Asistencia[]>>(`/api/v1/asistencias${params}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getById: async (id: string): Promise<Asistencia> => {
    try {
      const response = await api.get<ApiResponse<Asistencia>>(`/api/v1/asistencias/${id}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  create: async (data: Partial<Asistencia>): Promise<Asistencia> => {
    try {
      const response = await api.post<Asistencia>("/api/v1/asistencias", data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  update: async (id: string, data: Partial<Asistencia>): Promise<Asistencia> => {
    try {
      const response = await api.put<Asistencia>(`/api/v1/asistencias/${id}`, data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await api.delete(`/api/v1/asistencias/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
