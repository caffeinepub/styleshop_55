import { create } from "zustand";
import { persist } from "zustand/middleware";

const ADMIN_TOKEN_KEY = "dammys-admin-token";

interface AdminStore {
  token: string | null;
  setToken: (token: string) => void;
  clearToken: () => void;
  isAuthenticated: () => boolean;
}

export const useAdminStore = create<AdminStore>()(
  persist(
    (set, get) => ({
      token: null,

      setToken: (token) => set({ token }),

      clearToken: () => set({ token: null }),

      isAuthenticated: () => {
        const { token } = get();
        return !!token && token.length > 0;
      },
    }),
    {
      name: ADMIN_TOKEN_KEY,
      partialize: (state) => ({ token: state.token }),
    },
  ),
);
