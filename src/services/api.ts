import axios, { AxiosInstance, AxiosError, AxiosResponse } from "axios";
import { API_BASE_URL, TOKEN_KEY, REFRESH_TOKEN_KEY, ERROR_MESSAGES } from "@/constants";
import type { ApiResponse } from "@/types";

let apiInstance: AxiosInstance;

const createAxiosInstance = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request interceptor
  instance.interceptors.request.use(
    (config) => {
      const token = typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor
  instance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as any;

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const refreshToken =
            typeof window !== "undefined" ? localStorage.getItem(REFRESH_TOKEN_KEY) : null;

          if (!refreshToken) {
            throw new Error("No refresh token available");
          }

          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });

          const { token, refreshToken: newRefreshToken } = response.data;

          if (typeof window !== "undefined") {
            localStorage.setItem(TOKEN_KEY, token);
            if (newRefreshToken) {
              localStorage.setItem(REFRESH_TOKEN_KEY, newRefreshToken);
            }
          }

          originalRequest.headers.Authorization = `Bearer ${token}`;
          return instance(originalRequest);
        } catch (refreshError) {
          if (typeof window !== "undefined") {
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem(REFRESH_TOKEN_KEY);
            window.location.href = "/auth/login";
          }
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

export const getApiInstance = (): AxiosInstance => {
  if (!apiInstance) {
    apiInstance = createAxiosInstance();
  }
  return apiInstance;
};

export const api = {
get: async <T>(url: string): Promise<AxiosResponse<T>> => {
  return getApiInstance().get<T>(url);
},

  post: async <T>(url: string, data?: any, config = {}): Promise<AxiosResponse<ApiResponse<T>>> => {
    return getApiInstance().post<ApiResponse<T>>(url, data, config);
  },

  put: async <T>(url: string, data?: any, config = {}): Promise<AxiosResponse<ApiResponse<T>>> => {
    return getApiInstance().put<ApiResponse<T>>(url, data, config);
  },

  patch: async <T>(url: string, data?: any, config = {}): Promise<AxiosResponse<ApiResponse<T>>> => {
    return getApiInstance().patch<ApiResponse<T>>(url, data, config);
  },

  delete: async <T>(url: string, config = {}): Promise<AxiosResponse<ApiResponse<T>>> => {
    return getApiInstance().delete<ApiResponse<T>>(url, config);
  },
};

export const handleApiError = (error: any): string => {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      return ERROR_MESSAGES.UNAUTHORIZED;
    }
    if (error.response?.status === 403) {
      return ERROR_MESSAGES.FORBIDDEN;
    }
    if (error.response?.status === 404) {
      return ERROR_MESSAGES.NOT_FOUND;
    }
    if (error.response?.status === 500) {
      return ERROR_MESSAGES.SERVER_ERROR;
    }
    if (error.message === "Network Error") {
      return ERROR_MESSAGES.NETWORK_ERROR;
    }
    return error.response?.data?.error || ERROR_MESSAGES.SERVER_ERROR;
  }
  return ERROR_MESSAGES.SERVER_ERROR;
};
