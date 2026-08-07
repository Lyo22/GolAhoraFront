import { api, handleApiError } from "@/services/api";
import type { Competencia, Partido, EquipoCompetencia, ApiResponse } from "@/types";

export const competenciaService = {
  getAll: async (): Promise<Competencia[]> => {
    try {
      const response = await api.get<Competencia[]>("/competencia");

      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },  

  getById: async (id: string): Promise<Competencia> => {
    try {
      const response = await api.get<ApiResponse<Competencia>>(`/competencia/${id}`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  create: async (data: Partial<Competencia>): Promise<Competencia> => {
    try {
      const response = await api.post<Competencia>("/competencia", data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  update: async (id: string, data: Partial<Competencia>): Promise<Competencia> => {
    try {
      const response = await api.put<Competencia>(`/competencia/${id}`, data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await api.delete(`/competencia/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  inscribirEquipo: async (id: string, idEquipo: string): Promise<void> => {
    try {
      await api.post(`/competencia/${id}/equipos/${idEquipo}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  eliminarEquipo: async (id: string, idEquipo: string): Promise<void> => {
    try {
      await api.delete(`/competencia/${id}/equipos/${idEquipo}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  generarFixture: async (id: string): Promise<Partido[]> => {
    try {
      const response = await api.post<Partido[]>(`/competencia/${id}/fixture`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getFixture: async (id: string): Promise<Partido[]> => {
    try {
      const response = await api.get<ApiResponse<Partido[]>>(`/competencia/${id}/fixture`);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
