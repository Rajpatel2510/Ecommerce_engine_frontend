import { create } from "zustand";
import { notifications } from "../data/mockData";

export const useNotificationStore = create((set) => ({
  notifications,
  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((item) => (item.id === id ? { ...item, read: true } : item))
    })),
  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((item) => ({ ...item, read: true }))
    }))
}));
