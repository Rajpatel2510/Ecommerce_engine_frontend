import { create } from "zustand";

export const useProductStore = create((set) => ({
  filters: {
    query: "",
    category: "",
    inStock: false,
    sort: "popular"
  },
  setFilters: (payload) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...payload
      }
    })),
  resetFilters: () =>
    set({
      filters: {
        query: "",
        category: "",
        inStock: false,
        sort: "popular"
      }
    })
}));
