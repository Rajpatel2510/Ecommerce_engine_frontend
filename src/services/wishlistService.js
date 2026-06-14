import { placeholderRequest } from "./apiClient";

export const wishlistService = {
  getWishlist: () =>
    placeholderRequest({
      url: "/wishlist",
      data: { items: [] }
    }),
  addWishlistItem: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/wishlist/items",
      payload,
      data: payload
    }),
  removeWishlistItem: (id) =>
    placeholderRequest({
      method: "DELETE",
      url: `/wishlist/items/${id}`,
      data: { id, removed: true }
    })
};
