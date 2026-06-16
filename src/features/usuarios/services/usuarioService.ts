import { api, handleApiError } from "@/services/api";
import type { User, PaginatedResponse } from "@/types";

export const usuariosService = {
  getAll: async (): Promise<PaginatedResponse<User>> => {
    try {
      const response = await api.get<PaginatedResponse<User>>(
        `/usuario`
      );
      return response.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getById: async (id: string): Promise<User> => {
    try {
      const response = await api.get<User>(`/usuario/${id}`);
      return response.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  update: async (id: string, data: Partial<User>): Promise<User> => {
    try {
      const response = await api.put<User>(`/usuario/${id}`, data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

    post: async (data: User): Promise<void> => {
    try {
      console.log(data)
      await api.post(`/usuario`, data);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await api.delete(`/usuario/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  updateProfile: async (id: string, data: Partial<User>): Promise<User> => {
    try {
      const response = await api.put<User>(`/usuario/${id}`, data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  changePassword: async (id: string, currentPassword: string, newPassword: string): Promise<{ message: string }> => {
    try {
      const response = await api.post<{ message: string }>(
        `/usuarios/${id}/change-password`,
        { currentPassword, newPassword }
      );
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  search: async (query: string, page = 1, limit = 10): Promise<PaginatedResponse<User>> => {
    try {
      const response = await api.get<PaginatedResponse<User>>(
        `/usuarios/search?q=${query}&page=${page}&limit=${limit}`
      );
      return response.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
