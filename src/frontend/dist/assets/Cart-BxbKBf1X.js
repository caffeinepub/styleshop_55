import { u as useCartStore, j as jsxRuntimeExports, S as ShoppingBag, L as Link, B as Button, A as ArrowRight, T as Trash2, M as Minus, P as Plus, f as Separator } from "./index-f1ROqYe3.js";
import { m as motion } from "./proxy-BAm5Jka6.js";
function formatPrice(cents) {
  return `₦${(cents / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}
function Cart() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice } = useCartStore();
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-3xl mx-auto px-4 md:px-6 py-24 text-center",
        "data-ocid": "cart-empty-page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-12 h-12 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Your cart is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Looks like you haven't added anything yet." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2",
              size: "lg",
              "data-ocid": "cart-start-shopping",
              children: [
                "Start Shopping ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          ) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 md:px-6 py-8", "data-ocid": "cart-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl text-foreground mb-8", children: [
      "Shopping Cart (",
      totalItems(),
      " items)"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-4", children: items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: idx * 0.08 },
          className: "flex gap-4 bg-card border border-border rounded-xl p-4",
          "data-ocid": `cart-page-item-${item.product.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/product/$id",
                params: { id: String(item.product.id) },
                className: "shrink-0",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-32 rounded-lg overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.product.imageUrl,
                    alt: item.product.name,
                    className: "w-full h-full object-cover hover:scale-105 transition-smooth",
                    onError: (e) => {
                      e.target.src = "/assets/images/placeholder.svg";
                    }
                  }
                ) })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/product/$id",
                    params: { id: String(item.product.id) },
                    className: "font-display font-semibold text-foreground hover:text-accent transition-colors line-clamp-2",
                    children: item.product.name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeItem(
                      item.product.id,
                      item.selectedSize,
                      item.selectedColor
                    ),
                    "aria-label": `Remove ${item.product.name}`,
                    className: "shrink-0 text-muted-foreground hover:text-destructive transition-colors p-1",
                    "data-ocid": `cart-page-remove-${item.product.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 text-xs text-muted-foreground mt-1", children: [
                item.selectedSize && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Size: ",
                  item.selectedSize
                ] }),
                item.selectedColor && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "· Color: ",
                  item.selectedColor
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 border border-border rounded-full overflow-hidden", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => updateQuantity(
                        item.product.id,
                        item.selectedSize,
                        item.selectedColor,
                        item.quantity - 1
                      ),
                      "aria-label": "Decrease quantity",
                      className: "w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 text-center text-sm font-semibold", children: item.quantity }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => updateQuantity(
                        item.product.id,
                        item.selectedSize,
                        item.selectedColor,
                        item.quantity + 1
                      ),
                      "aria-label": "Increase quantity",
                      className: "w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground", children: formatPrice(item.product.price * item.quantity) })
              ] })
            ] })
          ]
        },
        `${item.product.id}-${item.selectedSize}-${item.selectedColor}`
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-xl p-6 sticky top-32",
          "data-ocid": "order-summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground mb-4", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Subtotal (",
                  totalItems(),
                  " items)"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(totalPrice()) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: "Free" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold text-foreground text-base", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(totalPrice()) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/checkout", className: "block mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2 transition-smooth",
                size: "lg",
                "data-ocid": "cart-page-checkout-btn",
                children: [
                  "Proceed to Checkout ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "block mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                className: "w-full text-muted-foreground hover:text-foreground text-sm",
                "data-ocid": "cart-page-continue-shopping",
                children: "Continue Shopping"
              }
            ) })
          ]
        }
      ) })
    ] })
  ] });
}
export {
  Cart
};
