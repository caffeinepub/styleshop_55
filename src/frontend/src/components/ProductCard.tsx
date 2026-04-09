import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { useCartStore } from "../store/cartStore";
import type { Product } from "../types";

function resolveImageUrl(url: string): string {
  if (!url) return "/assets/images/placeholder.svg";
  if (url.startsWith("/images/")) return `${window.location.origin}${url}`;
  return url;
}

function formatPrice(cents: number) {
  return `₦${(cents / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}

interface QuickAddProps {
  product: Product;
}

function QuickAddButton({ product }: QuickAddProps) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[0] ?? "";
    const defaultColor = product.colors[0] ?? "";
    addItem(product, defaultSize, defaultColor);
    openCart();
  };

  return (
    <button
      type="button"
      onClick={handleQuickAdd}
      className="w-full flex items-center justify-between px-4 py-2.5 bg-accent text-accent-foreground text-sm font-semibold rounded-lg hover:bg-accent/90 transition-smooth group"
      aria-label={`Quick add ${product.name} to cart`}
      data-ocid={`quick-add-${product.id}`}
    >
      <span>Quick Add</span>
      <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
    </button>
  );
}

export interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.5) }}
    >
      <Link
        to="/product/$id"
        params={{ id: String(product.id) }}
        className="group block rounded-xl overflow-hidden bg-card border border-border hover:border-accent/40 shadow-card hover:shadow-subtle transition-smooth"
        data-ocid={`product-card-${product.id}`}
      >
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <img
            src={resolveImageUrl(product.imageUrl)}
            alt={product.name}
            className="w-full h-full object-cover product-card-img"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />

          {product.badge && (
            <div
              className={cn(
                "absolute top-2.5 right-2.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded",
                product.badge === "NEW"
                  ? "bg-accent text-accent-foreground"
                  : "bg-foreground text-background",
              )}
            >
              {product.badge}
            </div>
          )}

          {!product.inStock && (
            <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-card px-3 py-1 rounded-full border border-border">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            {product.gender !== "unisex"
              ? product.gender.toUpperCase()
              : "UNISEX"}{" "}
            · {product.category.toUpperCase()}
          </p>
          <h3 className="font-display font-semibold text-foreground text-sm leading-snug mb-1 line-clamp-2 min-w-0">
            {product.name}
          </h3>
          <p className="font-display font-bold text-foreground">
            {formatPrice(product.price)}
          </p>

          {/* Sizes preview */}
          {product.sizes.length > 0 && (
            <div className="flex gap-1 mt-2 flex-wrap">
              {product.sizes.slice(0, 4).map((size) => (
                <span
                  key={size}
                  className="text-[10px] text-muted-foreground border border-border rounded px-1.5 py-0.5"
                >
                  {size}
                </span>
              ))}
              {product.sizes.length > 4 && (
                <span className="text-[10px] text-muted-foreground py-0.5">
                  +{product.sizes.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Color swatches */}
          {product.colors.length > 0 && (
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {product.colors.slice(0, 4).map((color) => (
                <span
                  key={color}
                  className="text-[10px] text-muted-foreground"
                  title={color}
                >
                  {color}
                </span>
              ))}
              {product.colors.length > 4 && (
                <span className="text-[10px] text-muted-foreground">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Quick add */}
          {product.inStock && (
            <div className="mt-3">
              <QuickAddButton product={product} />
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
