import { create } from "zustand";
import { persist } from "zustand/middleware";

function calculate(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal > 2999 || subtotal === 0 ? 0 : 99;
  const discount = Math.round(subtotal * 0.08);

  return {
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    delivery,
    discount,
    total: Math.max(subtotal + delivery - discount, 0)
  };
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) =>
        set((state) => {
          const exists = state.items.find((item) => item.id === product.id);

          if (exists) {
            return {
              items: state.items.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
              )
            };
          }

          return {
            items: [...state.items, { ...product, quantity }]
          };
        }),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items
            .map((item) => (item.id === id ? { ...item, quantity: Math.max(quantity, 1) } : item))
            .filter((item) => item.quantity > 0)
        })),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id)
        })),
      clearCart: () => set({ items: [] }),
      totals: () => calculate(get().items)
    }),
    {
      name: "marketflow-cart"
    }
  )
);
