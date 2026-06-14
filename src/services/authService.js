import { placeholderRequest } from "./apiClient";

export const authService = {
  login: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/auth/login",
      payload,
      data: {
        token: "demo-token",
        user: {
          id: "USR-101",
          name: "Rhea Sharma",
          email: payload.email,
          role: "customer"
        }
      }
    }),
  register: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/auth/register",
      payload,
      data: { message: "Registration request accepted", user: payload }
    }),
  forgotPassword: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/auth/forgot-password",
      payload,
      data: { message: "Reset link queued" }
    }),
  resetPassword: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/auth/reset-password",
      payload,
      data: { message: "Password reset queued" }
    }),
  logout: () =>
    placeholderRequest({
      method: "POST",
      url: "/auth/logout",
      data: { message: "Logged out" }
    })
};
