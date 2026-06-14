import { create } from "zustand";
import { persist } from "zustand/middleware";

const defaultUser = {
  id: "USR-101",
  name: "Rhea Sharma",
  email: "rhea@example.com",
  role: "customer"
};

export const useAuthStore = create(
  persist(
    (set) => ({
      isAuthenticated: true,
      token: "demo-token",
      user: defaultUser,
      login: ({ token, user }) =>
        set({
          isAuthenticated: true,
          token,
          user
        }),
      logout: () =>
        set({
          isAuthenticated: false,
          token: null,
          user: null
        }),
      setRole: (role) =>
        set((state) => ({
          isAuthenticated: true,
          token: state.token || "demo-token",
          user: {
            ...(state.user || defaultUser),
            role
          }
        })),
      updateUser: (payload) =>
        set((state) => ({
          user: {
            ...state.user,
            ...payload
          }
        }))
    }),
    {
      name: "marketflow-auth"
    }
  )
);
