import { create } from "zustand";
import { orders } from "../data/mockData";

export const useOrderStore = create((set) => ({
  orders,
  addOrder: (payload) =>
    set((state) => ({
      orders: [{ id: `ORD-${Date.now()}`, status: "Processing", date: new Date().toISOString(), ...payload }, ...state.orders]
    })),
  updateOrderStatus: (id, status) =>
    set((state) => ({
      orders: state.orders.map((order) => (order.id === id ? { ...order, status } : order))
    }))
}));
