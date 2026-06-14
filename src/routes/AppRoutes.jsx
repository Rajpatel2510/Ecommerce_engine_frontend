import { Route, Routes } from "react-router-dom";
import { CustomerLayout } from "../layouts/CustomerLayout";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ProtectedRoute } from "./ProtectedRoute";
import { NotFound } from "../pages/NotFound";

import { Login } from "../pages/customer/Login";
import { Register } from "../pages/customer/Register";
import { ForgotPassword } from "../pages/customer/ForgotPassword";
import { ResetPassword } from "../pages/customer/ResetPassword";
import { Home } from "../pages/customer/Home";
import { Categories } from "../pages/customer/Categories";
import { ProductListing } from "../pages/customer/ProductListing";
import { ProductDetails } from "../pages/customer/ProductDetails";
import { SearchResults } from "../pages/customer/SearchResults";
import { Cart } from "../pages/customer/Cart";
import { Wishlist } from "../pages/customer/Wishlist";
import { Checkout } from "../pages/customer/Checkout";
import { Payment } from "../pages/customer/Payment";
import { OrderSuccess } from "../pages/customer/OrderSuccess";
import { Profile } from "../pages/customer/Profile";
import { Addresses } from "../pages/customer/Addresses";
import { MyOrders } from "../pages/customer/MyOrders";
import { OrderDetails } from "../pages/customer/OrderDetails";
import { Notifications } from "../pages/customer/Notifications";
import { Settings } from "../pages/customer/Settings";

import { SellerDashboard } from "../pages/seller/Dashboard";
import { SellerProductsList } from "../pages/seller/ProductsList";
import { AddProduct } from "../pages/seller/AddProduct";
import { EditProduct } from "../pages/seller/EditProduct";
import { Inventory } from "../pages/seller/Inventory";
import { SellerOrders } from "../pages/seller/Orders";
import { SellerCoupons } from "../pages/seller/Coupons";
import { SellerReports } from "../pages/seller/Reports";
import { SellerProfile } from "../pages/seller/Profile";
import { SellerSettings } from "../pages/seller/Settings";

import { AdminDashboard } from "../pages/admin/Dashboard";
import { UsersManagement } from "../pages/admin/Users";
import { SellersManagement } from "../pages/admin/Sellers";
import { CategoriesManagement } from "../pages/admin/Categories";
import { ProductsManagement } from "../pages/admin/Products";
import { OrdersManagement } from "../pages/admin/Orders";
import { CouponsManagement } from "../pages/admin/Coupons";
import { ReportsAnalytics } from "../pages/admin/Reports";
import { AuditLogs } from "../pages/admin/AuditLogs";
import { SystemSettings } from "../pages/admin/Settings";

const signedInRoles = ["customer", "seller", "admin"];

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="categories" element={<Categories />} />
        <Route path="products" element={<ProductListing />} />
        <Route path="products/:productId" element={<ProductDetails />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="order-success" element={<OrderSuccess />} />
        <Route element={<ProtectedRoute allowedRoles={signedInRoles} />}>
          <Route path="checkout" element={<Checkout />} />
          <Route path="payment" element={<Payment />} />
          <Route path="profile" element={<Profile />} />
          <Route path="addresses" element={<Addresses />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="orders/:orderId" element={<OrderDetails />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["seller"]} />}>
        <Route path="seller" element={<DashboardLayout type="seller" />}>
          <Route index element={<SellerDashboard />} />
          <Route path="products" element={<SellerProductsList />} />
          <Route path="products/new" element={<AddProduct />} />
          <Route path="products/:productId/edit" element={<EditProduct />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="orders" element={<SellerOrders />} />
          <Route path="coupons" element={<SellerCoupons />} />
          <Route path="reports" element={<SellerReports />} />
          <Route path="profile" element={<SellerProfile />} />
          <Route path="settings" element={<SellerSettings />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="admin" element={<DashboardLayout type="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UsersManagement />} />
          <Route path="sellers" element={<SellersManagement />} />
          <Route path="categories" element={<CategoriesManagement />} />
          <Route path="products" element={<ProductsManagement />} />
          <Route path="orders" element={<OrdersManagement />} />
          <Route path="coupons" element={<CouponsManagement />} />
          <Route path="reports" element={<ReportsAnalytics />} />
          <Route path="audit-logs" element={<AuditLogs />} />
          <Route path="settings" element={<SystemSettings />} />
        </Route>
      </Route>
    </Routes>
  );
}
