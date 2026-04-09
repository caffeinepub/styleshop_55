import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { AdminLayout } from "./components/AdminLayout";
import { Layout } from "./components/Layout";
import { FilterProvider, useFilters } from "./store/filterContext";

// Storefront pages (lazy)
const ProductGrid = lazy(() =>
  import("./pages/ProductGrid").then((m) => ({ default: m.ProductGrid })),
);
const ProductDetail = lazy(() =>
  import("./pages/ProductDetail").then((m) => ({ default: m.ProductDetail })),
);
const Cart = lazy(() =>
  import("./pages/Cart").then((m) => ({ default: m.Cart })),
);
const Checkout = lazy(() =>
  import("./pages/Checkout").then((m) => ({ default: m.Checkout })),
);
const OrderConfirmation = lazy(() =>
  import("./pages/OrderConfirmation").then((m) => ({
    default: m.OrderConfirmation,
  })),
);

// Admin pages (lazy)
const AdminLogin = lazy(() =>
  import("./pages/Admin/AdminLogin").then((m) => ({ default: m.AdminLogin })),
);
const AdminDashboard = lazy(() =>
  import("./pages/Admin/AdminDashboard").then((m) => ({
    default: m.AdminDashboard,
  })),
);
const ProductForm = lazy(() =>
  import("./pages/Admin/ProductForm").then((m) => ({ default: m.ProductForm })),
);

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  );
}

function AdminPageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950">
      <div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
    </div>
  );
}

function RootLayout() {
  const { filters, setGender, setCategory, setSearchTerm } = useFilters();
  return (
    <Layout
      filters={filters}
      onGenderChange={setGender}
      onCategoryChange={setCategory}
      onSearchChange={setSearchTerm}
    />
  );
}

// ---- Storefront router ----
const storefrontRootRoute = createRootRoute({ component: RootLayout });

const indexRoute = createRoute({
  getParentRoute: () => storefrontRootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProductGrid />
    </Suspense>
  ),
});

const productDetailRoute = createRoute({
  getParentRoute: () => storefrontRootRoute,
  path: "/product/$id",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProductDetail />
    </Suspense>
  ),
});

const cartRoute = createRoute({
  getParentRoute: () => storefrontRootRoute,
  path: "/cart",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Cart />
    </Suspense>
  ),
});

const checkoutRoute = createRoute({
  getParentRoute: () => storefrontRootRoute,
  path: "/checkout",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Checkout />
    </Suspense>
  ),
});

const orderConfirmationRoute = createRoute({
  getParentRoute: () => storefrontRootRoute,
  path: "/order-confirmation/$orderId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <OrderConfirmation />
    </Suspense>
  ),
});

const storefrontRouter = createRouter({
  routeTree: storefrontRootRoute.addChildren([
    indexRoute,
    productDetailRoute,
    cartRoute,
    checkoutRoute,
    orderConfirmationRoute,
  ]),
});

// ---- Admin router ----
const adminRootRoute = createRootRoute({ component: () => <AdminLayout /> });

const adminLoginRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<AdminPageLoader />}>
      <AdminLogin />
    </Suspense>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin/dashboard",
  component: () => (
    <Suspense fallback={<AdminPageLoader />}>
      <AdminDashboard />
    </Suspense>
  ),
});

const adminProductNewRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin/products/new",
  component: () => (
    <Suspense fallback={<AdminPageLoader />}>
      <ProductForm />
    </Suspense>
  ),
});

const adminProductEditRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin/products/edit/$id",
  component: () => (
    <Suspense fallback={<AdminPageLoader />}>
      <ProductForm />
    </Suspense>
  ),
});

const adminRouter = createRouter({
  routeTree: adminRootRoute.addChildren([
    adminLoginRoute,
    adminDashboardRoute,
    adminProductNewRoute,
    adminProductEditRoute,
  ]),
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof storefrontRouter;
  }
}

function isAdminPath() {
  if (typeof window === "undefined") return false;
  return window.location.pathname.startsWith("/admin");
}

export default function App() {
  if (isAdminPath()) {
    return <RouterProvider router={adminRouter} />;
  }
  return (
    <FilterProvider>
      <RouterProvider router={storefrontRouter} />
    </FilterProvider>
  );
}
