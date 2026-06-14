import { useQuery } from "@tanstack/react-query";
import { productService } from "../services/productService";

export function useProducts(filters = {}) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: async () => {
      const response = await productService.getProducts(filters);
      return response.data;
    },
    staleTime: 60_000
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      const response = await productService.getFeaturedProducts();
      return response.data;
    },
    staleTime: 60_000
  });
}

export function useProduct(productId) {
  return useQuery({
    queryKey: ["products", productId],
    queryFn: async () => {
      const response = await productService.getProductById(productId);
      return response.data;
    },
    enabled: Boolean(productId),
    staleTime: 60_000
  });
}
