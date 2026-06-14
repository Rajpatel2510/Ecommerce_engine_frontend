import { useQuery } from "@tanstack/react-query";
import { adminService } from "../services/adminService";
import { sellerService } from "../services/sellerService";

export function useSellerDashboard() {
  return useQuery({
    queryKey: ["seller-dashboard"],
    queryFn: async () => {
      const response = await sellerService.getDashboard();
      return response.data;
    }
  });
}

export function useAdminDashboard() {
  return useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: async () => {
      const response = await adminService.getDashboard();
      return response.data;
    }
  });
}
