import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useCartStore } from "../store/cartStore";

function formatPrice(cents: number) {
  return `₦${(cents / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCartStore();
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  return (
    <>
      {/* Backdrop */}
      <div
        ref={overlayRef}
        onClick={closeCart}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") closeCart();
        }}
        role="presentation"
        className={cn(
          "fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm transition-opacity duration-300",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
        aria-hidden="true"
      />

      {/* Drawer */}
      <dialog
        open={isOpen}
        aria-label="Shopping cart"
        className={cn(
          "fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-card shadow-2xl flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] m-0 p-0 border-0 h-full",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
        data-ocid="cart-drawer"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-accent" />
            <h2 className="font-display font-bold text-lg text-foreground">
              Your Cart
            </h2>
            {totalItems() > 0 && (
              <span className="w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                {totalItems()}
              </span>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={closeCart}
            aria-label="Close cart"
            className="hover:text-accent transition-colors"
            data-ocid="cart-close"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div
            className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center"
            data-ocid="cart-empty"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <ShoppingBag className="w-9 h-9 text-muted-foreground" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground text-lg">
                Your cart is empty
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Add some items to get started
              </p>
            </div>
            <Button
              variant="outline"
              onClick={closeCart}
              className="mt-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-smooth"
              data-ocid="cart-continue-shopping"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6 py-4">
              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                    className="flex gap-4"
                    data-ocid={`cart-item-${item.product.id}`}
                  >
                    {/* Product image */}
                    <Link
                      to="/product/$id"
                      params={{ id: String(item.product.id) }}
                      onClick={closeCart}
                      className="shrink-0"
                    >
                      <div className="w-20 h-24 rounded-lg overflow-hidden bg-muted">
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          className="w-full h-full object-cover transition-smooth hover:scale-105"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/assets/images/placeholder.svg";
                          }}
                        />
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <Link
                          to="/product/$id"
                          params={{ id: String(item.product.id) }}
                          onClick={closeCart}
                          className="font-display font-semibold text-sm text-foreground hover:text-accent transition-colors line-clamp-2"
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
                          className="shrink-0 text-muted-foreground hover:text-destructive transition-colors p-1 -mt-1"
                          data-ocid={`cart-remove-${item.product.id}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                        {item.selectedSize && (
                          <span>Size: {item.selectedSize}</span>
                        )}
                        {item.selectedColor && (
                          <span>· {item.selectedColor}</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Qty controls */}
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
                            className="w-7 h-7 flex items-center justify-center hover:bg-secondary transition-colors"
                            data-ocid={`cart-qty-decrease-${item.product.id}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold">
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
                            className="w-7 h-7 flex items-center justify-center hover:bg-secondary transition-colors"
                            data-ocid={`cart-qty-increase-${item.product.id}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-display font-bold text-sm text-foreground">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </ScrollArea>

            {/* Summary & CTA */}
            <div className="border-t border-border px-6 py-5 space-y-4 bg-card">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">Subtotal</span>
                <span className="font-display font-bold text-lg text-foreground">
                  {formatPrice(totalPrice())}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping and taxes calculated at checkout
              </p>
              <Separator />
              <Link to="/checkout" onClick={closeCart}>
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold gap-2 transition-smooth"
                  size="lg"
                  data-ocid="cart-checkout-btn"
                >
                  Checkout <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button
                variant="ghost"
                className="w-full text-muted-foreground hover:text-foreground text-sm"
                onClick={closeCart}
                data-ocid="cart-continue-shopping-bottom"
              >
                Continue Shopping
              </Button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
