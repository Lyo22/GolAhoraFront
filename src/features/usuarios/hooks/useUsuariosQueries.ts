"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usuariosService } from "@/features/usuarios/services/usuarioService";
import type { User } from "@/types";

export function useUsuarios(page = 1, limit = 10) {
  return useQuery({
    queryKey: ["usuarios", { page, limit }],
    queryFn: () => usuariosService.getAll(),
  });
}

export function useUsuario(id: string) {
  return useQuery({
    queryKey: ["usuario", id],
    queryFn: () => usuariosService.getById(id),
    enabled: !!id,
  });
}

export function useSearchUsuarios(query: string, page = 1, limit = 10) {
  return useQuery({
    queryKey: ["usuario", "search", query, { page, limit }],
    queryFn: () => usuariosService.search(query, page, limit),
    enabled: query.length > 0,
  });
}

export function useUpdateUsuario() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<User> }) =>
      usuariosService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["usuario"] });
      queryClient.invalidateQueries({ queryKey: ["usuario", id] });
    },
  });
}

export function useDeleteUsuario() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => usuariosService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usuario"] });
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<User> }) =>
      usuariosService.updateProfile(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["usuario", id] });
      queryClient.invalidateQueries({ queryKey: ["current-user"] });
    },
  });
}

export function useCreateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({  data }: {  data: User }) =>
      usuariosService.post( data),
    onSuccess: (_, {}) => {
      queryClient.invalidateQueries({ queryKey: ["usuario"] });
      queryClient.invalidateQueries({ queryKey: ["current-user"] });
    },
  });
}


export function useChangePassword() {
  return useMutation({
    mutationFn: ({
      id,
      currentPassword,
      newPassword,
    }: {
      id: string;
      currentPassword: string;
      newPassword: string;
    }) => usuariosService.changePassword(id, currentPassword, newPassword),
  });
}
