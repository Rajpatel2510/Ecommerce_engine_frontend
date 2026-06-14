import {
  BarChart3,
  Bell,
  Boxes,
  ClipboardList,
  Grid3X3,
  Home,
  Layers3,
  LayoutDashboard,
  Package,
  Percent,
  Settings,
  ShoppingBag,
  Tags,
  UserRound,
  Users
} from "lucide-react";

export const customerNav = [
  { label: "Home", href: "/", icon: Home },
  { label: "Categories", href: "/categories", icon: Grid3X3 },
  { label: "Products", href: "/products", icon: ShoppingBag },
  { label: "Orders", href: "/orders", icon: ClipboardList },
  { label: "Profile", href: "/profile", icon: UserRound }
];

export const sellerNav = [
  { label: "Dashboard", href: "/seller", icon: LayoutDashboard },
  { label: "Products", href: "/seller/products", icon: Package },
  { label: "Add Product", href: "/seller/products/new", icon: Tags },
  { label: "Inventory", href: "/seller/inventory", icon: Boxes },
  { label: "Orders", href: "/seller/orders", icon: ClipboardList },
  { label: "Coupons", href: "/seller/coupons", icon: Percent },
  { label: "Reports", href: "/seller/reports", icon: BarChart3 },
  { label: "Profile", href: "/seller/profile", icon: UserRound },
  { label: "Settings", href: "/seller/settings", icon: Settings }
];

export const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Sellers", href: "/admin/sellers", icon: ShoppingBag },
  { label: "Categories", href: "/admin/categories", icon: Layers3 },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Orders", href: "/admin/orders", icon: ClipboardList },
  { label: "Coupons", href: "/admin/coupons", icon: Percent },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  { label: "Audit Logs", href: "/admin/audit-logs", icon: Bell },
  { label: "Settings", href: "/admin/settings", icon: Settings }
];
