import { c as createLucideIcon, j as jsxRuntimeExports, d as Slot, a as cn, e as cva, f as useParams, g as useNavigate, u as useCartStore, r as reactExports, h as Separator, B as Button, S as ShoppingBag, M as Minus, P as Plus } from "./index-cm9b_tQJ.js";
import { S as Skeleton } from "./skeleton-D43hQm6K.js";
import { a as useProduct } from "./useProducts-BdJaovmm.js";
import { m as motion } from "./proxy-C4RXQutX.js";
import { A as ArrowLeft } from "./arrow-left-B6UkVAub.js";
import "./useQuery-CKcSTgOy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode);
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
function formatPrice(cents) {
  return `₦${(cents / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}
function ProductSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-8",
      "data-ocid": "product-loading",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 mb-6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[3/4] rounded-2xl w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-28" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-px w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16 mt-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-14 rounded-lg" }, i)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg mt-4" })
          ] })
        ] })
      ]
    }
  );
}
function ProductNotFound() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-24 text-center",
      "data-ocid": "product-not-found",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-5xl mb-5", children: "🛍️" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Product not found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 text-sm", children: "This product doesn't exist or may have been removed." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: () => navigate({ to: "/" }),
            className: "bg-accent text-accent-foreground hover:bg-accent/90",
            "data-ocid": "not-found-back-btn",
            children: "Back to Shop"
          }
        )
      ]
    }
  );
}
function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-0 border border-border rounded-lg overflow-hidden w-fit",
      "data-ocid": "quantity-selector",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Decrease quantity",
            onClick: () => onChange(Math.max(min, value - 1)),
            disabled: value <= min,
            className: "w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors",
            "data-ocid": "quantity-decrease",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "w-10 h-10 flex items-center justify-center text-sm font-semibold text-foreground select-none",
            "aria-live": "polite",
            "aria-atomic": "true",
            children: value
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Increase quantity",
            onClick: () => onChange(Math.min(max, value + 1)),
            disabled: value >= max,
            className: "w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors",
            "data-ocid": "quantity-increase",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
          }
        )
      ]
    }
  );
}
function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { data: product, isLoading } = useProduct(Number(id));
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const openCart = useCartStore((s) => s.openCart);
  const [selectedSize, setSelectedSize] = reactExports.useState("");
  const [selectedColor, setSelectedColor] = reactExports.useState("");
  const [quantity, setQuantity] = reactExports.useState(1);
  const [added, setAdded] = reactExports.useState(false);
  const [sizeError, setSizeError] = reactExports.useState(false);
  const handleAddToCart = () => {
    if (!product) return;
    if (product.sizes.length > 0 && !selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    const size = selectedSize || "One Size";
    const color = selectedColor || (product.colors[0] ?? "");
    addItem(product, size, color);
    if (quantity > 1) {
      updateQuantity(product.id, size, color, quantity);
    }
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 2500);
  };
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ProductSkeleton, {});
  if (!product) return /* @__PURE__ */ jsxRuntimeExports.jsx(ProductNotFound, {});
  const isOutOfStock = !product.inStock;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-8 pb-16",
      "data-ocid": "product-detail",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.button,
          {
            type: "button",
            initial: { opacity: 0, x: -8 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.3 },
            onClick: () => navigate({ to: "/" }),
            className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors mb-6",
            "data-ocid": "product-back",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              "Back to all products"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -20 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.45 },
              className: "relative",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden aspect-[3/4] bg-muted shadow-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: product.imageUrl,
                    alt: product.name,
                    className: "w-full h-full object-cover",
                    onError: (e) => {
                      e.target.src = "/assets/images/placeholder.svg";
                    }
                  }
                ) }),
                product.badge && !isOutOfStock && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: cn(
                      "absolute top-4 left-4 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded",
                      product.badge === "NEW" ? "bg-accent text-accent-foreground" : "bg-foreground text-background"
                    ),
                    children: product.badge
                  }
                ),
                isOutOfStock && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-4 left-4 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded bg-muted text-muted-foreground border border-border", children: "Out of Stock" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 20 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.45, delay: 0.1 },
              className: "flex flex-col gap-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "secondary",
                      className: "text-[10px] uppercase tracking-widest font-semibold",
                      "data-ocid": "product-gender-badge",
                      children: product.gender === "unisex" ? "Unisex" : product.gender === "male" ? "Men" : "Women"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-[10px] uppercase tracking-widest font-semibold",
                      "data-ocid": "product-category-badge",
                      children: product.category
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    className: "font-display font-bold text-2xl md:text-3xl text-foreground leading-tight mb-2",
                    "data-ocid": "product-name",
                    children: product.name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-display font-bold text-2xl text-foreground mb-4",
                    "data-ocid": "product-price",
                    children: formatPrice(product.price)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-muted-foreground text-sm leading-relaxed mb-6",
                    "data-ocid": "product-description",
                    children: product.description
                  }
                ),
                product.colors.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold uppercase tracking-wider text-foreground mb-2.5", children: [
                    "Color",
                    selectedColor && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 font-normal text-muted-foreground normal-case capitalize", children: [
                      "— ",
                      selectedColor
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: product.colors.map((color) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setSelectedColor(color),
                      className: cn(
                        "px-3 py-1.5 rounded-full text-xs font-medium border transition-smooth",
                        selectedColor === color ? "border-accent bg-accent/10 text-accent" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                      ),
                      "data-ocid": `color-option-${color.replace(/[\s/]+/g, "-").toLowerCase()}`,
                      children: color
                    },
                    color
                  )) })
                ] }),
                product.sizes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: cn(
                        "text-xs font-semibold uppercase tracking-wider mb-2.5",
                        sizeError ? "text-destructive" : "text-foreground"
                      ),
                      children: [
                        "Size",
                        sizeError && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-normal normal-case text-destructive ml-2", children: "— Please select a size" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: product.sizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        setSelectedSize(size);
                        setSizeError(false);
                      },
                      className: cn(
                        "min-w-[44px] h-10 px-3 rounded-lg text-sm font-semibold border transition-smooth",
                        selectedSize === size ? "border-accent bg-accent text-accent-foreground" : sizeError ? "border-destructive/40 text-foreground hover:border-accent hover:text-accent" : "border-border text-foreground hover:border-accent hover:text-accent"
                      ),
                      "data-ocid": `size-option-${size.toLowerCase()}`,
                      children: size
                    },
                    size
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-5" }),
                !isOutOfStock && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-foreground mb-2.5", children: "Quantity" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    QuantitySelector,
                    {
                      value: quantity,
                      onChange: setQuantity,
                      min: 1,
                      max: 99
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      onClick: handleAddToCart,
                      disabled: isOutOfStock,
                      className: cn(
                        "flex-1 gap-2 font-semibold transition-smooth text-sm",
                        added ? "bg-accent/80 text-accent-foreground" : isOutOfStock ? "bg-muted text-muted-foreground cursor-not-allowed" : "bg-accent text-accent-foreground hover:bg-accent/90"
                      ),
                      size: "lg",
                      "data-ocid": "add-to-cart-btn",
                      children: added ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }),
                        " Added to Cart!"
                      ] }) : isOutOfStock ? "Out of Stock" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4" }),
                        " Add to Cart"
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      size: "icon",
                      className: "w-12 h-12 shrink-0 border-border hover:border-accent hover:text-accent transition-smooth",
                      "aria-label": "Save to wishlist",
                      "data-ocid": "wishlist-btn",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-5 h-5" })
                    }
                  )
                ] }),
                !isOutOfStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-3 flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-accent shrink-0 inline-block" }),
                  "In stock · Free shipping on orders over ₦50,000"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-3 flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-destructive shrink-0 inline-block" }),
                  "Currently out of stock"
                ] })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  ProductDetail
};
