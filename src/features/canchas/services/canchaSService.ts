import { api, handleApiError } from "@/services/api";
import type { ApiResponse, Cancha, PaginatedResponse, TipoCancha } from "@/types";
import { AxiosResponse } from "axios";

export const canchasService = {
  getAll: async (): Promise<Cancha[]> => {
    try {
      const response = await api.get<Cancha[]>("/cancha");

      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
    getAllTipoCancha: async (): Promise<TipoCancha[]> => {
    try {
      const response = await api.get<TipoCancha[]>("/tipoCancha");
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
// ?page=${page}&limit=${limit}
  getById: async (id: string): Promise<Cancha> => {
    try {
      const response = await api.get<Cancha>(`/cancha/${id}`);
      return response.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  create: async (data: Partial<Cancha>): Promise<Cancha> => {
    try {
      console.log("data", data);
      const response = await api.post<Cancha>("/cancha", data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  update: async (id: string, data: Partial<Cancha>): Promise<Cancha> => {
    try {
      const response = await api.put<Cancha>(`/cancha/${id}`, data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await api.delete(`/cancha/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  search: async (query: string): Promise<Cancha[]> => {
    try {
      const response = await api.get<Cancha[]>(`/cancha/search?q=${query}`);
      return response.data || [];
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
