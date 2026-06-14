import { useState } from "react";
import {
  Bell,
  ChevronDown,
  Heart,
  Menu,
  PackageSearch,
  ShoppingCart,
  Store,
  UserRound
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { customerNav } from "../../constants/navigation";
import { categories } from "../../data/mockData";
import { useAuthStore } from "../../store/authStore";
import { useCartStore } from "../../store/cartStore";
import { useNotificationStore } from "../../store/notificationStore";
import { useWishlistStore } from "../../store/wishlistStore";
import { initials } from "../../utils/formatters";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";
import { SearchBox } from "../ui/SearchBox";
import { Drawer } from "../modals/Drawer";

const roles = [
  { label: "Customer", value: "customer", href: "/" },
  { label: "Seller", value: "seller", href: "/seller" },
  { label: "Admin", value: "admin", href: "/admin" }
];

export function Header() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, isAuthenticated, logout, setRole } = useAuthStore();
  const cartCount = useCartStore((state) => state.totals().count);
  const wishlistCount = useWishlistStore((state) => state.items.length);
  const unreadCount = useNotificationStore((state) => state.notifications.filter((item) => !item.read).length);

  function submitSearch(event) {
    event.preventDefault();
    const value = query.trim();
    navigate(value ? `/search?q=${encodeURIComponent(value)}` : "/products");
    setMobileOpen(false);
  }

  function chooseRole(role) {
    const selected = roles.find((item) => item.value === role);
    setRole(role);
    navigate(selected?.href || "/");
    setProfileOpen(false);
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <IconButton icon={Menu} label="Open navigation" className="lg:hidden" onClick={() => setMobileOpen(true)} />
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white">
            <Store className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="hidden text-lg font-black text-slate-950 sm:inline">MarketFlow</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <div className="group relative">
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Categories
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-11 w-[36rem] rounded-lg border border-slate-200 bg-white p-4 opacity-0 shadow-soft transition group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-3">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/products?category=${category.id}`}
                    className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50"
                  >
                    <img src={category.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                    <span>
                      <span className="block font-bold text-slate-950">{category.name}</span>
                      <span className="text-sm text-slate-500">{category.itemCount.toLocaleString("en-IN")} items</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {customerNav.slice(0, 3).map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `inline-flex h-10 items-center rounded-lg px-3 text-sm font-semibold ${
                  isActive ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden min-w-0 flex-1 md:block">
          <SearchBox value={query} onChange={(event) => setQuery(event.target.value)} onSubmit={submitSearch} />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Link className="relative hidden sm:inline-flex" to="/wishlist" aria-label="Wishlist" title="Wishlist">
            <IconButton icon={Heart} label="Wishlist" />
            {wishlistCount ? (
              <span className="absolute -right-1 -top-1 rounded-full bg-rose-600 px-1.5 text-xs font-bold text-white">{wishlistCount}</span>
            ) : null}
          </Link>
          <Link className="relative" to="/cart" aria-label="Cart" title="Cart">
            <IconButton icon={ShoppingCart} label="Cart" />
            {cartCount ? (
              <span className="absolute -right-1 -top-1 rounded-full bg-brand-600 px-1.5 text-xs font-bold text-white">{cartCount}</span>
            ) : null}
          </Link>
          <Link className="relative hidden sm:inline-flex" to="/notifications" aria-label="Notifications" title="Notifications">
            <IconButton icon={Bell} label="Notifications" />
            {unreadCount ? (
              <span className="absolute -right-1 -top-1 rounded-full bg-amber-500 px-1.5 text-xs font-bold text-white">{unreadCount}</span>
            ) : null}
          </Link>

          {isAuthenticated && user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-700 hover:border-brand-500"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                  {initials(user.name)}
                </span>
                <span className="hidden xl:inline">{user.name}</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
              {profileOpen ? (
                <div className="absolute right-0 mt-2 w-64 rounded-lg border border-slate-200 bg-white p-2 shadow-soft">
                  <div className="border-b border-slate-100 p-3">
                    <p className="font-bold text-slate-950">{user.name}</p>
                    <p className="text-sm text-slate-500">{user.email}</p>
                  </div>
                  <div className="p-2">
                    {roles.map((role) => (
                      <button
                        key={role.value}
                        type="button"
                        onClick={() => chooseRole(role.value)}
                        className={`mb-1 flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                          user.role === role.value ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        {role.label}
                        {user.role === role.value ? <PackageSearch className="h-4 w-4" aria-hidden="true" /> : null}
                      </button>
                    ))}
                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="mt-1 flex rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      Account
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        navigate("/login");
                      }}
                      className="flex w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="hidden gap-2 sm:flex">
              <Button variant="secondary" onClick={() => navigate("/login")} icon={UserRound}>
                Login
              </Button>
              <Button onClick={() => navigate("/register")}>Register</Button>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 py-3 md:hidden">
        <SearchBox value={query} onChange={(event) => setQuery(event.target.value)} onSubmit={submitSearch} />
      </div>

      <Drawer open={mobileOpen} title="MarketFlow" onClose={() => setMobileOpen(false)}>
        <nav className="grid gap-2">
          {customerNav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 font-semibold ${
                  isActive ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              <item.icon className="h-5 w-5" aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
          <div className="my-3 border-t border-slate-200" />
          {roles.map((role) => (
            <button
              key={role.value}
              type="button"
              onClick={() => chooseRole(role.value)}
              className={`flex items-center rounded-lg px-3 py-3 text-left font-semibold ${
                user?.role === role.value ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {role.label}
            </button>
          ))}
        </nav>
      </Drawer>
    </header>
  );
}
