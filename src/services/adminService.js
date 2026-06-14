import {
  activityFeed,
  categories,
  coupons,
  dashboardMetrics,
  orders,
  products,
  salesTrend,
  users
} from "../data/mockData";
import { placeholderRequest } from "./apiClient";

export const adminService = {
  getDashboard: () =>
    placeholderRequest({
      url: "/admin/dashboard",
      data: {
        metrics: dashboardMetrics.admin,
        trend: salesTrend,
        activity: activityFeed
      }
    }),
  getUsers: () =>
    placeholderRequest({
      url: "/admin/users",
      data: users
    }),
  getSellers: () =>
    placeholderRequest({
      url: "/admin/sellers",
      data: users.filter((user) => user.role === "Seller")
    }),
  getCategories: () =>
    placeholderRequest({
      url: "/admin/categories",
      data: categories
    }),
  getProducts: () =>
    placeholderRequest({
      url: "/admin/products",
      data: products
    }),
  getOrders: () =>
    placeholderRequest({
      url: "/admin/orders",
      data: orders
    }),
  getCoupons: () =>
    placeholderRequest({
      url: "/admin/coupons",
      data: coupons
    }),
  getAuditLogs: () =>
    placeholderRequest({
      url: "/admin/audit-logs",
      data: activityFeed.map((message, index) => ({
        id: `AUD-${index + 101}`,
        actor: index % 2 ? "System" : "Admin",
        action: message,
        status: index % 2 ? "Info" : "Success"
      }))
    })
};
