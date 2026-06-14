import { coupons, dashboardMetrics, orders, products, salesTrend } from "../data/mockData";
import { placeholderRequest } from "./apiClient";

export const sellerService = {
  getDashboard: () =>
    placeholderRequest({
      url: "/seller/dashboard",
      data: {
        metrics: dashboardMetrics.seller,
        trend: salesTrend,
        recentOrders: orders.slice(0, 3)
      }
    }),
  getProducts: () =>
    placeholderRequest({
      url: "/seller/products",
      data: products
    }),
  getInventory: () =>
    placeholderRequest({
      url: "/seller/inventory",
      data: products.map((product) => ({
        id: product.id,
        name: product.name,
        stock: product.stock,
        status: product.stock < 20 ? "Low Stock" : "Available"
      }))
    }),
  getOrders: () =>
    placeholderRequest({
      url: "/seller/orders",
      data: orders
    }),
  getCoupons: () =>
    placeholderRequest({
      url: "/seller/coupons",
      data: coupons
    })
};
