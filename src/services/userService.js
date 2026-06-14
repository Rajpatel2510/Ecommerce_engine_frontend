import { notifications, orders, users } from "../data/mockData";
import { placeholderRequest } from "./apiClient";

export const userService = {
  getProfile: () =>
    placeholderRequest({
      url: "/users/me",
      data: users[0]
    }),
  updateProfile: (payload) =>
    placeholderRequest({
      method: "PATCH",
      url: "/users/me",
      payload,
      data: payload
    }),
  getAddresses: () =>
    placeholderRequest({
      url: "/users/me/addresses",
      data: [
        {
          id: "addr-1",
          name: "Home",
          line: "42, Indiranagar, Bengaluru",
          city: "Bengaluru",
          pincode: "560038",
          default: true
        },
        {
          id: "addr-2",
          name: "Office",
          line: "8th Floor, Cyber City",
          city: "Gurugram",
          pincode: "122002",
          default: false
        }
      ]
    }),
  getOrders: () =>
    placeholderRequest({
      url: "/users/me/orders",
      data: orders
    }),
  getNotifications: () =>
    placeholderRequest({
      url: "/users/me/notifications",
      data: notifications
    })
};
