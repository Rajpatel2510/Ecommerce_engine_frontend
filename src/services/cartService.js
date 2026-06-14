import { placeholderRequest } from "./apiClient";

export const cartService = {
  getCart: () =>
    placeholderRequest({
      url: "/cart",
      data: { items: [] }
    }),
  addToCart: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/cart/items",
      payload,
      data: payload
    }),
  updateCartItem: (id, payload) =>
    placeholderRequest({
      method: "PATCH",
      url: `/cart/items/${id}`,
      payload,
      data: { id, ...payload }
    }),
  removeCartItem: (id) =>
    placeholderRequest({
      method: "DELETE",
      url: `/cart/items/${id}`,
      data: { id, removed: true }
    })
};
