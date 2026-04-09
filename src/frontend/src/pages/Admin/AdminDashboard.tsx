import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useState } from "react";

function resolveImageUrl(url: string): string {
  if (!url) return "/assets/images/placeholder.svg";
  if (url.startsWith("/images/")) return `${window.location.origin}${url}`;
  return url;
}
import { toast } from "sonner";
import type { Product } from "../../backend";
import {
  useAdminDeleteAllProducts,
  useAdminDeleteProduct,
  useAdminProducts,
} from "../../hooks/useAdminQueries";
import { useAdminStore } from "../../store/adminStore";

function formatPrice(price: bigint) {
  return `₦${Number(price).toLocaleString("en-NG")}`;
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function ProductRow({
  product,
  onDelete,
}: {
  product: Product;
  onDelete: (product: Product) => void;
}) {
  return (
    <tr
      className="admin-table-row border-b border-slate-100 group"
      data-ocid={`product-row-${product.id}`}
    >
      <td className="px-4 py-3">
        <div className="w-12 h-14 rounded-md overflow-hidden bg-slate-100 shrink-0">
          {product.imageUrl ? (
            <img
              src={resolveImageUrl(product.imageUrl)}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package size={18} className="text-slate-300" />
            </div>
          )}
        </div>
      </td>
      <td className="px-4 py-3">
        <p className="font-medium text-sm text-slate-800 truncate max-w-[200px]">
          {product.name}
        </p>
        <p className="text-xs text-slate-400 truncate max-w-[200px] mt-0.5">
          {product.description}
        </p>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-slate-600">
          {capitalize(product.category)}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-slate-600">
          {capitalize(product.gender)}
        </span>
      </td>
      <td className="px-4 py-3 text-right font-mono text-sm font-semibold text-slate-800">
        {formatPrice(product.price)}
      </td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap gap-1 max-w-[120px]">
          {product.sizes.slice(0, 3).map((s) => (
            <span
              key={s}
              className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded"
            >
              {s}
            </span>
          ))}
          {product.sizes.length > 3 && (
            <span className="text-xs text-slate-400">
              +{product.sizes.length - 3}
            </span>
          )}
        </div>
      </td>
      <td className="px-4 py-3">
        <Badge
          variant={product.inStock ? "default" : "secondary"}
          className={
            product.inStock
              ? "bg-emerald-100 text-emerald-700 border-emerald-200"
              : ""
          }
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </Badge>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-smooth">
          <a href={`/admin/products/edit/${product.id}`}>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50"
              aria-label={`Edit ${product.name}`}
              data-ocid={`edit-product-${product.id}`}
            >
              <Pencil size={15} />
            </Button>
          </a>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-slate-500 hover:text-red-600 hover:bg-red-50"
            aria-label={`Delete ${product.name}`}
            onClick={() => onDelete(product)}
            data-ocid={`delete-product-${product.id}`}
          >
            <Trash2 size={15} />
          </Button>
        </div>
      </td>
    </tr>
  );
}

function TableSkeleton() {
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((key) => (
        <tr key={key} className="border-b border-slate-100">
          <td className="px-4 py-3">
            <Skeleton className="h-14 w-12 rounded-md" />
          </td>
          <td className="px-4 py-3">
            <Skeleton className="h-4 w-40" />
          </td>
          <td className="px-4 py-3">
            <Skeleton className="h-4 w-20" />
          </td>
          <td className="px-4 py-3">
            <Skeleton className="h-4 w-16" />
          </td>
          <td className="px-4 py-3">
            <Skeleton className="h-4 w-20 ml-auto" />
          </td>
          <td className="px-4 py-3">
            <Skeleton className="h-4 w-24" />
          </td>
          <td className="px-4 py-3">
            <Skeleton className="h-6 w-20 rounded-full" />
          </td>
          <td className="px-4 py-3">
            <Skeleton className="h-8 w-16" />
          </td>
        </tr>
      ))}
    </>
  );
}

export function AdminDashboard() {
  const { isAuthenticated } = useAdminStore();
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [showDeleteAll, setShowDeleteAll] = useState(false);

  const { data: products, isLoading } = useAdminProducts();
  const deleteProduct = useAdminDeleteProduct();
  const deleteAllProducts = useAdminDeleteAllProducts();

  // Auth guard
  if (!isAuthenticated()) {
    window.location.href = "/admin";
    return null;
  }

  const filtered = (products ?? []).filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteProduct.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success(`"${deleteTarget.name}" deleted`);
        setDeleteTarget(null);
      },
      onError: (err) => {
        toast.error(err.message || "Failed to delete product");
        setDeleteTarget(null);
      },
    });
  };

  const handleDeleteAll = () => {
    deleteAllProducts.mutate(undefined, {
      onSuccess: () => {
        toast.success("All products deleted");
        setShowDeleteAll(false);
      },
      onError: (err) => {
        toast.error(err.message || "Failed to delete all products");
        setShowDeleteAll(false);
      },
    });
  };

  return (
    <div className="p-6 lg:p-8 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-800">
            Products
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {isLoading
              ? "Loading..."
              : `${products?.length ?? 0} products total`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {(products?.length ?? 0) > 0 && (
            <Button
              variant="outline"
              className="gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 hover:text-red-700"
              onClick={() => setShowDeleteAll(true)}
              data-ocid="delete-all-btn"
            >
              <Trash2 size={15} />
              Delete All
            </Button>
          )}
          <a href="/admin/products/new">
            <Button
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold gap-2"
              data-ocid="create-product-btn"
            >
              <Plus size={16} />
              Add Product
            </Button>
          </a>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4 max-w-sm">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="pl-9 bg-card border-border"
          data-ocid="products-search"
        />
      </div>

      {/* Table */}
      <div className="admin-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Image
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Gender
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Price (₦)
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Sizes
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <TableSkeleton />
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-16 text-center"
                    data-ocid="empty-products"
                  >
                    <Package
                      size={36}
                      className="mx-auto text-slate-300 mb-3"
                    />
                    <p className="text-slate-500 font-medium">
                      {search
                        ? "No products match your search"
                        : "No products yet"}
                    </p>
                    {!search && (
                      <a href="/admin/products/new">
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-4 gap-2"
                        >
                          <Plus size={14} />
                          Add your first product
                        </Button>
                      </a>
                    )}
                  </td>
                </tr>
              ) : (
                filtered.map((product) => (
                  <ProductRow
                    key={String(product.id)}
                    product={product}
                    onDelete={setDeleteTarget}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Single Confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <strong>"{deleteTarget?.name}"</strong>? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-cancel-btn">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white"
              data-ocid="delete-confirm-btn"
            >
              {deleteProduct.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete All Confirmation */}
      <AlertDialog
        open={showDeleteAll}
        onOpenChange={(open) => !open && setShowDeleteAll(false)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete All Products</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <strong>all {products?.length ?? 0} products</strong>? This cannot
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-all-cancel-btn">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAll}
              className="bg-red-600 hover:bg-red-700 text-white"
              data-ocid="delete-all-confirm-btn"
            >
              {deleteAllProducts.isPending
                ? "Deleting..."
                : "Delete All Products"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
