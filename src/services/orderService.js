import { orders } from "../data/mockData";
import { placeholderRequest } from "./apiClient";

export const orderService = {
  getOrders: (params) =>
    placeholderRequest({
      url: "/orders",
      params,
      data: { items: orders, total: orders.length }
    }),
  getOrderById: (id) =>
    placeholderRequest({
      url: `/orders/${id}`,
      data: orders.find((order) => order.id === id) || orders[0]
    }),
  createOrder: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/orders",
      payload,
      data: { id: `ORD-${Date.now()}`, status: "Processing", ...payload }
    }),
  cancelOrder: (id) =>
    placeholderRequest({
      method: "PATCH",
      url: `/orders/${id}/cancel`,
      data: { id, status: "Cancelled" }
    })
};
