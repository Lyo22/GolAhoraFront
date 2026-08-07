import { api, handleApiError } from "@/services/api";
import type { AuthResponse, LoginCredentials, RegisterCredentials, AuthUser, ApiResponse } from "@/types";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>("/auth/login", credentials);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  register: async (data: RegisterCredentials): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>("/auth/register", data);
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  logout: async (): Promise<void> => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    }
  },

  refresh: async (refreshToken: string): Promise<{ token: string; refreshToken: string }> => {
    try {
      const response = await api.post<{ token: string; refreshToken: string }>("/auth/refresh", { refreshToken });
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  forgotPassword: async (email: string): Promise<{ message: string }> => {
    try {
      const response = await api.post<{ message: string }>("/auth/forgot-password", { email });
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  resetPassword: async (token: string, password: string): Promise<{ message: string }> => {
    try {
      const response = await api.post<{ message: string }>("/auth/reset-password", { token, password });
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getCurrentUser: async (): Promise<AuthUser> => {
    try {
      const response = await api.get<ApiResponse<AuthUser>>("/auth/me");
      return response.data.data!;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
