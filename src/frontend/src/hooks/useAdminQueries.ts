import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  CreateProductRequest,
  Product,
  UpdateProductRequest,
} from "../backend";
import { useAdminStore } from "../store/adminStore";

export interface UploadImageParams {
  file: File;
}

export interface UploadImageResult {
  url: string;
}

function useBackendActor() {
  return useActor(createActor);
}

export function useHasAdminPassword() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<boolean>({
    queryKey: ["hasAdminPassword"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.hasAdminPassword();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminLogin() {
  const { actor, isFetching } = useBackendActor();
  const setToken = useAdminStore((s) => s.setToken);

  return useMutation<string, Error, string>({
    mutationFn: async (password: string) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      const result = await actor.adminLogin({ password });
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok.token;
    },
    onSuccess: (token) => setToken(token),
  });
}

export function useSetAdminPassword() {
  const { actor, isFetching } = useBackendActor();
  const setToken = useAdminStore((s) => s.setToken);

  return useMutation<void, Error, { token: string; newPassword: string }>({
    mutationFn: async ({ token, newPassword }) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      const result = await actor.setAdminPassword(token, newPassword);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: (_, { token }) => setToken(token),
  });
}

export function useAdminLogout() {
  const { actor } = useBackendActor();
  const clearToken = useAdminStore((s) => s.clearToken);
  const token = useAdminStore((s) => s.token);

  return useMutation<void, Error, void>({
    mutationFn: async () => {
      if (actor && token) {
        try {
          await actor.adminLogout(token);
        } catch {
          // Ignore logout errors — clear local token regardless
        }
      }
    },
    onSettled: () => clearToken(),
  });
}

export function useAdminProducts() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);

  return useQuery<Product[]>({
    queryKey: ["adminProducts"],
    queryFn: async () => {
      if (!actor || !token) return [];
      return actor.adminGetProducts(token);
    },
    enabled: !!actor && !isFetching && !!token,
  });
}

export function useAdminCreateProduct() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  const queryClient = useQueryClient();

  return useMutation<Product, Error, CreateProductRequest>({
    mutationFn: async (req) => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      return actor.adminCreateProduct(token, req);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminProducts"] }),
  });
}

export function useAdminUpdateProduct() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  const queryClient = useQueryClient();

  return useMutation<void, Error, UpdateProductRequest>({
    mutationFn: async (req) => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      const result = await actor.adminUpdateProduct(token, req);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminProducts"] }),
  });
}

export function useAdminDeleteProduct() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  const queryClient = useQueryClient();

  return useMutation<void, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      const result = await actor.adminDeleteProduct(token, id);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminProducts"] }),
  });
}

export function useAdminDeleteAllProducts() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: async () => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      try {
        const result = await actor.adminDeleteAllProducts(token);
        if (result.__kind__ === "err") throw new Error(result.err);
      } catch (e) {
        const message =
          e instanceof Error ? e.message : "Failed to delete all products";
        console.error("[adminDeleteAllProducts] error:", e);
        throw new Error(message);
      }
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminProducts"] }),
  });
}

export function useAdminUploadImage() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);

  return useMutation<UploadImageResult, Error, UploadImageParams>({
    mutationFn: async ({ file }) => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const result = await actor.adminUploadImage(token, file.type, bytes);
      if (result.__kind__ === "err") throw new Error(result.err);
      const relativeUrl = result.ok.url;
      const absoluteUrl = relativeUrl.startsWith("/")
        ? `${window.location.origin}${relativeUrl}`
        : relativeUrl;
      return { url: absoluteUrl };
    },
  });
}
