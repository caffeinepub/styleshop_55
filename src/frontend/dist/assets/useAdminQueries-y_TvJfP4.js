import { g as useQuery, n as useAdminStore, Z as useQueryClient, l as useActor, m as createActor } from "./index-f1ROqYe3.js";
import { u as useMutation } from "./useMutation-DHX4vlWT.js";
function useBackendActor() {
  return useActor(createActor);
}
function useHasAdminPassword() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["hasAdminPassword"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.hasAdminPassword();
    },
    enabled: !!actor && !isFetching
  });
}
function useAdminLogin() {
  const { actor, isFetching } = useBackendActor();
  const setToken = useAdminStore((s) => s.setToken);
  return useMutation({
    mutationFn: async (password) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      const result = await actor.adminLogin({ password });
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok.token;
    },
    onSuccess: (token) => setToken(token)
  });
}
function useSetAdminPassword() {
  const { actor, isFetching } = useBackendActor();
  const setToken = useAdminStore((s) => s.setToken);
  return useMutation({
    mutationFn: async ({ token, newPassword }) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      const result = await actor.setAdminPassword(token, newPassword);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: (_, { token }) => setToken(token)
  });
}
function useAdminProducts() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  return useQuery({
    queryKey: ["adminProducts"],
    queryFn: async () => {
      if (!actor || !token) return [];
      return actor.adminGetProducts(token);
    },
    enabled: !!actor && !isFetching && !!token
  });
}
function useAdminCreateProduct() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      return actor.adminCreateProduct(token, req);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["adminProducts"] })
  });
}
function useAdminUpdateProduct() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      const result = await actor.adminUpdateProduct(token, req);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["adminProducts"] })
  });
}
function useAdminDeleteProduct() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      const result = await actor.adminDeleteProduct(token, id);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["adminProducts"] })
  });
}
function useAdminDeleteAllProducts() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      try {
        const result = await actor.adminDeleteAllProducts(token);
        if (result.__kind__ === "err") throw new Error(result.err);
      } catch (e) {
        const message = e instanceof Error ? e.message : "Failed to delete all products";
        console.error("[adminDeleteAllProducts] error:", e);
        throw new Error(message);
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["adminProducts"] })
  });
}
function useAdminUploadImage() {
  const { actor, isFetching } = useBackendActor();
  const token = useAdminStore((s) => s.token);
  return useMutation({
    mutationFn: async ({ file }) => {
      if (!actor || isFetching || !token) throw new Error("Actor not ready");
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const result = await actor.adminUploadImage(token, file.type, bytes);
      if (result.__kind__ === "err") throw new Error(result.err);
      const relativeUrl = result.ok.url;
      const absoluteUrl = relativeUrl.startsWith("/") ? `${window.location.origin}${relativeUrl}` : relativeUrl;
      return { url: absoluteUrl };
    }
  });
}
export {
  useAdminLogin as a,
  useSetAdminPassword as b,
  useAdminProducts as c,
  useAdminDeleteProduct as d,
  useAdminDeleteAllProducts as e,
  useAdminCreateProduct as f,
  useAdminUpdateProduct as g,
  useAdminUploadImage as h,
  useHasAdminPassword as u
};
