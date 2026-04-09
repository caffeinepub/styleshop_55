import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Outlet } from "@tanstack/react-router";
import {
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingBag,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { useAdminLogout } from "../hooks/useAdminQueries";
import { useAdminStore } from "../store/adminStore";

function useBackendActor() {
  return useActor(createActor);
}

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
  { icon: Package, label: "Products", path: "/admin/dashboard" },
];

function SidebarLink({
  icon: Icon,
  label,
  path,
  active,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  path: string;
  active: boolean;
}) {
  return (
    <a
      href={path}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-smooth no-underline ${
        active
          ? "bg-indigo-600 text-white"
          : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
      }`}
      data-ocid={`admin-nav-${label.toLowerCase()}`}
    >
      <Icon size={18} />
      {label}
    </a>
  );
}

export function AdminLayout() {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "";
  const { actor } = useBackendActor();
  const clearToken = useAdminStore((s) => s.clearToken);
  const token = useAdminStore((s) => s.token);
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    try {
      if (actor && token) {
        await actor.adminLogout(token);
      }
    } catch {
      // Ignore errors
    } finally {
      clearToken();
      queryClient.clear();
      toast.success("Logged out successfully");
      window.location.href = "/admin";
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="admin-sidebar flex flex-col" data-ocid="admin-sidebar">
        <div className="flex items-center gap-2 px-6 py-5 border-b border-slate-700">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
            <ShoppingBag size={16} className="text-white" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-slate-100 truncate">
              Dammy's Wardrobe
            </p>
            <p className="text-xs text-slate-500">Admin Panel</p>
          </div>
        </div>

        <nav
          className="flex-1 px-3 py-4 space-y-1"
          aria-label="Admin navigation"
        >
          {NAV_ITEMS.map((item) => (
            <SidebarLink
              key={item.label}
              icon={item.icon}
              label={item.label}
              path={item.path}
              active={
                pathname === item.path || pathname.startsWith("/admin/products")
              }
            />
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-slate-700 space-y-1">
          <a
            href="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-smooth no-underline"
            data-ocid="admin-nav-storefront"
          >
            <Store size={18} />
            View Storefront
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-red-900/40 hover:text-red-400 transition-smooth"
            data-ocid="admin-logout-btn"
            aria-label="Logout"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="admin-main flex-1">
        <Outlet />
      </div>
    </div>
  );
}
