import { categories } from "../data/mockData";
import { placeholderRequest } from "./apiClient";

export const categoryService = {
  getCategories: () =>
    placeholderRequest({
      url: "/categories",
      data: categories
    }),
  getCategoryById: (id) =>
    placeholderRequest({
      url: `/categories/${id}`,
      data: categories.find((category) => category.id === id)
    }),
  createCategory: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/admin/categories",
      payload,
      data: { id: `cat-${Date.now()}`, ...payload }
    }),
  updateCategory: (id, payload) =>
    placeholderRequest({
      method: "PUT",
      url: `/admin/categories/${id}`,
      payload,
      data: { id, ...payload }
    })
};
