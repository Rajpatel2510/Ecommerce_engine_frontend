import { Outlet } from "react-router-dom";
import { adminNav, sellerNav } from "../constants/navigation";
import { Header } from "../components/navigation/Header";
import { Sidebar } from "../components/navigation/Sidebar";

export function DashboardLayout({ type }) {
  const isAdmin = type === "admin";

  return (
    <div className="min-h-screen bg-surface lg:flex">
      <Sidebar navItems={isAdmin ? adminNav : sellerNav} title={isAdmin ? "Admin Portal" : "Seller Portal"} />
      <div className="min-w-0 flex-1">
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
