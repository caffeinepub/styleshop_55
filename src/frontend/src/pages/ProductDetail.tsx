import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useProduct } from "../hooks/useProducts";
import { useCartStore } from "../store/cartStore";

function resolveImageUrl(url: string): string {
  if (!url) return "/assets/images/placeholder.svg";
  if (url.startsWith("/images/")) return `${window.location.origin}${url}`;
  return url;
}

function formatPrice(cents: number) {
  return `₦${(cents / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}

/* ── Loading skeleton ─────────────────────────────────────────────────────── */
function ProductSkeleton() {
  return (
    <div
      className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-8"
      data-ocid="product-loading"
    >
      <Skeleton className="h-4 w-32 mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <Skeleton className="aspect-[3/4] rounded-2xl w-full" />
        <div className="space-y-4 pt-2">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-7 w-20" />
          <Skeleton className="h-px w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-3 w-16 mt-6" />
          <div className="flex gap-2 flex-wrap">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-10 w-14 rounded-lg" />
            ))}
          </div>
          <Skeleton className="h-12 w-full rounded-lg mt-4" />
        </div>
      </div>
    </div>
  );
}

/* ── 404 state ────────────────────────────────────────────────────────────── */
function ProductNotFound() {
  const navigate = useNavigate();
  return (
    <div
      className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-24 text-center"
      data-ocid="product-not-found"
    >
      <p className="text-5xl mb-5">🛍️</p>
      <h2 className="font-display font-bold text-2xl text-foreground mb-2">
        Product not found
      </h2>
      <p className="text-muted-foreground mb-8 text-sm">
        This product doesn't exist or may have been removed.
      </p>
      <Button
        onClick={() => navigate({ to: "/" })}
        className="bg-accent text-accent-foreground hover:bg-accent/90"
        data-ocid="not-found-back-btn"
      >
        Back to Shop
      </Button>
    </div>
  );
}

/* ── Quantity selector ────────────────────────────────────────────────────── */
interface QuantitySelectorProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}

function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  return (
    <div
      className="flex items-center gap-0 border border-border rounded-lg overflow-hidden w-fit"
      data-ocid="quantity-selector"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        data-ocid="quantity-decrease"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span
        className="w-10 h-10 flex items-center justify-center text-sm font-semibold text-foreground select-none"
        aria-live="polite"
        aria-atomic="true"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        data-ocid="quantity-increase"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

/* ── Main component ───────────────────────────────────────────────────────── */
export function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { data: product, isLoading } = useProduct(Number(id));
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const openCart = useCartStore((s) => s.openCart);

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const handleAddToCart = () => {
    if (!product) return;
    if (product.sizes.length > 0 && !selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    const size = selectedSize || "One Size";
    const color = selectedColor || (product.colors[0] ?? "");
    // Add item then set the exact quantity
    addItem(product, size, color);
    if (quantity > 1) {
      updateQuantity(product.id, size, color, quantity);
    }
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 2500);
  };

  if (isLoading) return <ProductSkeleton />;
  if (!product) return <ProductNotFound />;

  const isOutOfStock = !product.inStock;

  return (
    <div
      className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-8 pb-16"
      data-ocid="product-detail"
    >
      {/* Back button */}
      <motion.button
        type="button"
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        onClick={() => navigate({ to: "/" })}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors mb-6"
        data-ocid="product-back"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to all products
      </motion.button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* ── Image ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden aspect-[3/4] bg-muted shadow-card">
            <img
              src={resolveImageUrl(product.imageUrl)}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "/assets/images/placeholder.svg";
              }}
            />
          </div>
          {/* Floating badges */}
          {product.badge && !isOutOfStock && (
            <span
              className={cn(
                "absolute top-4 left-4 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded",
                product.badge === "NEW"
                  ? "bg-accent text-accent-foreground"
                  : "bg-foreground text-background",
              )}
            >
              {product.badge}
            </span>
          )}
          {isOutOfStock && (
            <span className="absolute top-4 left-4 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded bg-muted text-muted-foreground border border-border">
              Out of Stock
            </span>
          )}
        </motion.div>

        {/* ── Info panel ── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex flex-col gap-0"
        >
          {/* Category + gender badges */}
          <div className="flex items-center gap-2 mb-3">
            <Badge
              variant="secondary"
              className="text-[10px] uppercase tracking-widest font-semibold"
              data-ocid="product-gender-badge"
            >
              {product.gender === "unisex"
                ? "Unisex"
                : product.gender === "male"
                  ? "Men"
                  : "Women"}
            </Badge>
            <Badge
              variant="outline"
              className="text-[10px] uppercase tracking-widest font-semibold"
              data-ocid="product-category-badge"
            >
              {product.category}
            </Badge>
          </div>

          {/* Name */}
          <h1
            className="font-display font-bold text-2xl md:text-3xl text-foreground leading-tight mb-2"
            data-ocid="product-name"
          >
            {product.name}
          </h1>

          {/* Price */}
          <p
            className="font-display font-bold text-2xl text-foreground mb-4"
            data-ocid="product-price"
          >
            {formatPrice(product.price)}
          </p>

          <Separator className="mb-5" />

          {/* Description */}
          <p
            className="text-muted-foreground text-sm leading-relaxed mb-6"
            data-ocid="product-description"
          >
            {product.description}
          </p>

          {/* Color selection */}
          {product.colors.length > 0 && (
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-2.5">
                Color
                {selectedColor && (
                  <span className="ml-2 font-normal text-muted-foreground normal-case capitalize">
                    — {selectedColor}
                  </span>
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    type="button"
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium border transition-smooth",
                      selectedColor === color
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
                    )}
                    data-ocid={`color-option-${color.replace(/[\s/]+/g, "-").toLowerCase()}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size selection */}
          {product.sizes.length > 0 && (
            <div className="mb-6">
              <p
                className={cn(
                  "text-xs font-semibold uppercase tracking-wider mb-2.5",
                  sizeError ? "text-destructive" : "text-foreground",
                )}
              >
                Size
                {sizeError && (
                  <span className="font-normal normal-case text-destructive ml-2">
                    — Please select a size
                  </span>
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={cn(
                      "min-w-[44px] h-10 px-3 rounded-lg text-sm font-semibold border transition-smooth",
                      selectedSize === size
                        ? "border-accent bg-accent text-accent-foreground"
                        : sizeError
                          ? "border-destructive/40 text-foreground hover:border-accent hover:text-accent"
                          : "border-border text-foreground hover:border-accent hover:text-accent",
                    )}
                    data-ocid={`size-option-${size.toLowerCase()}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <Separator className="mb-5" />

          {/* Quantity selector */}
          {!isOutOfStock && (
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-2.5">
                Quantity
              </p>
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                min={1}
                max={99}
              />
            </div>
          )}

          {/* Add to cart row */}
          <div className="flex gap-3">
            <Button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={cn(
                "flex-1 gap-2 font-semibold transition-smooth text-sm",
                added
                  ? "bg-accent/80 text-accent-foreground"
                  : isOutOfStock
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : "bg-accent text-accent-foreground hover:bg-accent/90",
              )}
              size="lg"
              data-ocid="add-to-cart-btn"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" /> Added to Cart!
                </>
              ) : isOutOfStock ? (
                "Out of Stock"
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </>
              )}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 shrink-0 border-border hover:border-accent hover:text-accent transition-smooth"
              aria-label="Save to wishlist"
              data-ocid="wishlist-btn"
            >
              <Heart className="w-5 h-5" />
            </Button>
          </div>

          {/* Stock indicator */}
          {!isOutOfStock ? (
            <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent shrink-0 inline-block" />
              In stock · Free shipping on orders over ₦50,000
            </p>
          ) : (
            <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-destructive shrink-0 inline-block" />
              Currently out of stock
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
