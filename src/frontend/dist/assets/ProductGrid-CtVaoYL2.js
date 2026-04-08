import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, a as cn, u as useCartStore, P as Plus, b as useFilters, S as ShoppingBag, G as GENDER_FILTERS, C as CATEGORY_FILTERS, r as reactExports } from "./index-cm9b_tQJ.js";
import { S as Skeleton } from "./skeleton-D43hQm6K.js";
import { m as motion } from "./proxy-C4RXQutX.js";
import { u as useFilteredProducts } from "./useProducts-BdJaovmm.js";
import "./useQuery-CKcSTgOy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
function formatPrice(cents) {
  return `₦${(cents / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}
function QuickAddButton({ product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[0] ?? "";
    const defaultColor = product.colors[0] ?? "";
    addItem(product, defaultSize, defaultColor);
    openCart();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: handleQuickAdd,
      className: "w-full flex items-center justify-between px-4 py-2.5 bg-accent text-accent-foreground text-sm font-semibold rounded-lg hover:bg-accent/90 transition-smooth group",
      "aria-label": `Quick add ${product.name} to cart`,
      "data-ocid": `quick-add-${product.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Quick Add" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 group-hover:rotate-90 transition-transform duration-200" })
      ]
    }
  );
}
function ProductCard({ product, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: Math.min(index * 0.06, 0.5) },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/product/$id",
          params: { id: String(product.id) },
          className: "group block rounded-xl overflow-hidden bg-card border border-border hover:border-accent/40 shadow-card hover:shadow-subtle transition-smooth",
          "data-ocid": `product-card-${product.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[3/4] overflow-hidden bg-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.imageUrl,
                  alt: product.name,
                  className: "w-full h-full object-cover product-card-img",
                  loading: "lazy",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              product.badge && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "absolute top-2.5 right-2.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded",
                    product.badge === "NEW" ? "bg-accent text-accent-foreground" : "bg-foreground text-background"
                  ),
                  children: product.badge
                }
              ),
              !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-card px-3 py-1 rounded-full border border-border", children: "Out of Stock" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1", children: [
                product.gender !== "unisex" ? product.gender.toUpperCase() : "UNISEX",
                " ",
                "· ",
                product.category.toUpperCase()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-snug mb-1 line-clamp-2 min-w-0", children: product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: formatPrice(product.price) }),
              product.sizes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 mt-2 flex-wrap", children: [
                product.sizes.slice(0, 4).map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-[10px] text-muted-foreground border border-border rounded px-1.5 py-0.5",
                    children: size
                  },
                  size
                )),
                product.sizes.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground py-0.5", children: [
                  "+",
                  product.sizes.length - 4
                ] })
              ] }),
              product.colors.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 mt-2 flex-wrap", children: [
                product.colors.slice(0, 4).map((color) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-[10px] text-muted-foreground",
                    title: color,
                    children: color
                  },
                  color
                )),
                product.colors.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
                  "+",
                  product.colors.length - 4
                ] })
              ] }),
              product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QuickAddButton, { product }) })
            ] })
          ]
        }
      )
    }
  );
}
function ProductCardSkeleton({ id }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl overflow-hidden bg-card border border-border",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[3/4] w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full mt-3" })
        ] })
      ]
    },
    id
  );
}
const SKELETON_IDS = [
  "sk-1",
  "sk-2",
  "sk-3",
  "sk-4",
  "sk-5",
  "sk-6",
  "sk-7",
  "sk-8"
];
function FilterPill({ label, active, onClick, ocid }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": ocid,
      className: cn(
        "px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth",
        active ? "bg-accent text-accent-foreground border-accent" : "bg-card text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"
      ),
      children: label
    }
  );
}
function SidebarFilter({
  selectedGender,
  selectedCategory,
  onGenderChange,
  onCategoryChange,
  onReset,
  activeCount
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "w-52 shrink-0 hidden lg:block", "data-ocid": "filter-sidebar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-[124px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm text-foreground", children: "Filters" }),
        activeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center", children: activeCount })
      ] }),
      activeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onReset,
          className: "text-xs text-muted-foreground hover:text-accent transition-colors duration-200 flex items-center gap-1",
          "data-ocid": "filter-reset",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3 h-3" }),
            "Reset"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground mb-3", children: "Gender" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5", children: GENDER_FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterPill,
          {
            label: f.label,
            active: selectedGender === f.value,
            onClick: () => onGenderChange(f.value),
            ocid: `sidebar-gender-${f.value}`
          },
          f.value
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground mb-3", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5", children: CATEGORY_FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterPill,
          {
            label: f.label,
            active: selectedCategory === f.value,
            onClick: () => onCategoryChange(f.value),
            ocid: `sidebar-category-${f.value}`
          },
          f.value
        )) })
      ] })
    ] })
  ] }) }) });
}
function MobileFilterPanel({
  selectedGender,
  selectedCategory,
  onGenderChange,
  onCategoryChange,
  onReset,
  activeCount
}) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:hidden mb-5", "data-ocid": "filter-mobile", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((v) => !v),
        className: "flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm font-semibold text-foreground hover:border-accent/50 transition-smooth",
        "data-ocid": "filter-mobile-toggle",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 text-accent" }),
          "Filters",
          activeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center", children: activeCount }),
          open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 ml-auto" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 ml-auto" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 bg-card border border-border rounded-xl p-4 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground", children: "Gender" }),
        activeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onReset,
            className: "text-xs text-muted-foreground hover:text-accent transition-colors duration-200 flex items-center gap-1",
            "data-ocid": "filter-reset-mobile",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3 h-3" }),
              "Reset all"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: GENDER_FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterPill,
        {
          label: f.label,
          active: selectedGender === f.value,
          onClick: () => onGenderChange(f.value),
          ocid: `mobile-gender-${f.value}`
        },
        f.value
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground", children: "Category" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: CATEGORY_FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterPill,
        {
          label: f.label,
          active: selectedCategory === f.value,
          onClick: () => onCategoryChange(f.value),
          ocid: `mobile-category-${f.value}`
        },
        f.value
      )) })
    ] })
  ] });
}
function ProductGrid() {
  const { filters, setGender, setCategory, resetFilters } = useFilters();
  const { gender, category, searchTerm } = filters;
  const { data: products, isLoading } = useFilteredProducts(
    gender,
    category,
    searchTerm
  );
  const all = products ?? [];
  const activeCount = (gender !== "all" ? 1 : 0) + (category !== "all" ? 1 : 0);
  const featured = all.filter((p) => p.badge).slice(0, 2);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8", children: [
    gender === "all" && category === "all" && !searchTerm && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "relative rounded-2xl overflow-hidden bg-secondary mb-10",
        "data-ocid": "hero-banner",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-center gap-6 p-8 md:p-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest text-accent mb-2", children: "New Season Arrivals" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-3xl md:text-5xl text-foreground leading-tight mb-4", children: [
              "WOMEN + MEN",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "FEATURED ARRIVALS" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm md:text-base mb-6 max-w-md", children: "Discover our latest collection — thoughtfully designed clothes, shoes, and essentials for modern living." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/",
                className: "inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-6 py-3 rounded-lg hover:bg-accent/90 transition-smooth text-sm",
                "data-ocid": "hero-shop-now",
                children: [
                  "Shop Now ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4" })
                ]
              }
            )
          ] }),
          featured.length >= 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:flex gap-3 shrink-0", children: featured.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/product/$id",
              params: { id: String(p.id) },
              className: "w-36 h-48 rounded-xl overflow-hidden bg-muted block",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: p.imageUrl,
                  alt: p.name,
                  className: "w-full h-full object-cover transition-smooth hover:scale-105",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              )
            },
            p.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-8 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SidebarFilter,
        {
          selectedGender: gender,
          selectedCategory: category,
          onGenderChange: setGender,
          onCategoryChange: setCategory,
          onReset: resetFilters,
          activeCount
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MobileFilterPanel,
          {
            selectedGender: gender,
            selectedCategory: category,
            onGenderChange: setGender,
            onCategoryChange: setCategory,
            onReset: resetFilters,
            activeCount
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display font-bold text-lg text-foreground",
              "data-ocid": "product-count",
              children: isLoading ? "Loading…" : `${all.length} Product${all.length !== 1 ? "s" : ""}`
            }
          ),
          (activeCount > 0 || searchTerm) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            searchTerm && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              '"',
              searchTerm,
              '"'
            ] }),
            activeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: resetFilters,
                className: "text-xs text-accent hover:underline flex items-center gap-1",
                "data-ocid": "clear-filters",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3 h-3" }),
                  "Clear filters"
                ]
              }
            )
          ] })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5",
            "data-ocid": "products-skeleton",
            children: SKELETON_IDS.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, { id }, id))
          }
        ) : all.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-24 text-center",
            "data-ocid": "products-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-16 h-16 text-muted-foreground mb-4 opacity-40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-xl mb-2", children: "No products found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-5", children: "Try adjusting your filters or search term." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: resetFilters,
                  className: "inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-smooth text-sm",
                  "data-ocid": "empty-reset-filters",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4" }),
                    "Reset Filters"
                  ]
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5",
            "data-ocid": "products-grid",
            children: all.map((product, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index }, product.id))
          }
        )
      ] })
    ] })
  ] });
}
export {
  ProductGrid
};
