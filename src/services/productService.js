import { products } from "../data/mockData";
import { placeholderRequest } from "./apiClient";

function applyProductFilters(params = {}) {
  const query = params.query?.toLowerCase();

  return products.filter((product) => {
    const matchesQuery = query
      ? [product.name, product.brand, product.seller, product.category].some((value) =>
          value.toLowerCase().includes(query)
        )
      : true;
    const matchesCategory = params.category ? product.category === params.category : true;
    const matchesStock = params.inStock ? product.stock > 0 : true;

    return matchesQuery && matchesCategory && matchesStock;
  });
}

export const productService = {
  getProducts: (params) =>
    placeholderRequest({
      url: "/products",
      params,
      data: {
        items: applyProductFilters(params),
        total: applyProductFilters(params).length
      }
    }),
  getFeaturedProducts: () =>
    placeholderRequest({
      url: "/products/featured",
      data: products.slice(0, 6)
    }),
  getProductById: (id) =>
    placeholderRequest({
      url: `/products/${id}`,
      data: products.find((product) => product.id === id) || products[0]
    }),
  createProduct: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/seller/products",
      payload,
      data: { id: `prd-${Date.now()}`, ...payload }
    }),
  updateProduct: (id, payload) =>
    placeholderRequest({
      method: "PUT",
      url: `/seller/products/${id}`,
      payload,
      data: { id, ...payload }
    }),
  deleteProduct: (id) =>
    placeholderRequest({
      method: "DELETE",
      url: `/seller/products/${id}`,
      data: { id, deleted: true }
    })
};
