import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useCartStore } from "../store/cartStore";

function formatPrice(cents: number) {
  return `₦${(cents / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}

export function Cart() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice } =
    useCartStore();

  if (items.length === 0) {
    return (
      <div
        className="max-w-3xl mx-auto px-4 md:px-6 py-24 text-center"
        data-ocid="cart-empty-page"
      >
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-12 h-12 text-muted-foreground" />
        </div>
        <h1 className="font-display font-bold text-2xl text-foreground mb-2">
          Your cart is empty
        </h1>
        <p className="text-muted-foreground mb-8">
          Looks like you haven't added anything yet.
        </p>
        <Link to="/">
          <Button
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2"
            size="lg"
            data-ocid="cart-start-shopping"
          >
            Start Shopping <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8" data-ocid="cart-page">
      <h1 className="font-display font-bold text-2xl text-foreground mb-8">
        Shopping Cart ({totalItems()} items)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, idx) => (
            <motion.div
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="flex gap-4 bg-card border border-border rounded-xl p-4"
              data-ocid={`cart-page-item-${item.product.id}`}
            >
              <Link
                to="/product/$id"
                params={{ id: String(item.product.id) }}
                className="shrink-0"
              >
                <div className="w-24 h-32 rounded-lg overflow-hidden bg-muted">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-smooth"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                </div>
              </Link>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <Link
                    to="/product/$id"
                    params={{ id: String(item.product.id) }}
                    className="font-display font-semibold text-foreground hover:text-accent transition-colors line-clamp-2"
                  >
                    {item.product.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      removeItem(
                        item.product.id,
                        item.selectedSize,
                        item.selectedColor,
                      )
                    }
                    aria-label={`Remove ${item.product.name}`}
                    className="shrink-0 text-muted-foreground hover:text-destructive transition-colors p-1"
                    data-ocid={`cart-page-remove-${item.product.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex gap-2 text-xs text-muted-foreground mt-1">
                  {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                  {item.selectedColor && (
                    <span>· Color: {item.selectedColor}</span>
                  )}
                </div>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-1 border border-border rounded-full overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.selectedSize,
                          item.selectedColor,
                          item.quantity - 1,
                        )
                      }
                      aria-label="Decrease quantity"
                      className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.selectedSize,
                          item.selectedColor,
                          item.quantity + 1,
                        )
                      }
                      aria-label="Increase quantity"
                      className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="font-display font-bold text-foreground">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div
            className="bg-card border border-border rounded-xl p-6 sticky top-32"
            data-ocid="order-summary"
          >
            <h2 className="font-display font-bold text-lg text-foreground mb-4">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal ({totalItems()} items)</span>
                <span>{formatPrice(totalPrice())}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="text-accent font-semibold">Free</span>
              </div>
              <Separator />
              <div className="flex justify-between font-display font-bold text-foreground text-base">
                <span>Total</span>
                <span>{formatPrice(totalPrice())}</span>
              </div>
            </div>

            <Link to="/checkout" className="block mt-6">
              <Button
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2 transition-smooth"
                size="lg"
                data-ocid="cart-page-checkout-btn"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>

            <Link to="/" className="block mt-3">
              <Button
                variant="ghost"
                className="w-full text-muted-foreground hover:text-foreground text-sm"
                data-ocid="cart-page-continue-shopping"
              >
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
