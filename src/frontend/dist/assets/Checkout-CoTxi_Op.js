import { e as useNavigate, u as useCartStore, r as reactExports, j as jsxRuntimeExports, I as Input, B as Button, f as Separator, i as ue } from "./index-f1ROqYe3.js";
import { L as Label } from "./label-CIC8Zf5j.js";
import { u as useCreateOrder } from "./useQueries-2pqLarCp.js";
import { A as ArrowLeft } from "./arrow-left-B5jMN6nu.js";
import { L as Lock } from "./lock-Bq_LuJzc.js";
import "./useMutation-DHX4vlWT.js";
function formatPrice(cents) {
  return `₦${(cents / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}
const EMPTY_FORM = {
  fullName: "",
  email: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: ""
};
function Checkout() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCartStore();
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [errors, setErrors] = reactExports.useState({});
  const createOrder = useCreateOrder();
  if (items.length === 0) {
    navigate({ to: "/" });
    return null;
  }
  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: void 0 }));
  };
  const validate = () => {
    const required = [
      "fullName",
      "email",
      "addressLine1",
      "city",
      "state",
      "postalCode",
      "country"
    ];
    const next = {};
    for (const key of required) {
      if (!form[key].trim()) next[key] = "This field is required";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      ue.error("Please fix the highlighted fields");
      return;
    }
    const orderItems = items.map((item) => ({
      productId: BigInt(item.product.id),
      quantity: BigInt(item.quantity),
      priceAtPurchase: BigInt(item.product.price)
    }));
    createOrder.mutate(
      {
        total: BigInt(totalPrice()),
        shippingAddress: {
          fullName: form.fullName,
          addressLine1: form.addressLine1,
          addressLine2: form.addressLine2,
          city: form.city,
          state: form.state,
          postalCode: form.postalCode,
          country: form.country
        },
        items: orderItems
      },
      {
        onSuccess: (confirmation) => {
          clearCart();
          navigate({
            to: "/order-confirmation/$orderId",
            params: { orderId: confirmation.orderId.toString() }
          });
        },
        onError: () => {
          ue.error("Failed to place order. Please try again.");
        }
      }
    );
  };
  const isSubmitting = createOrder.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-5xl mx-auto px-4 md:px-6 py-8",
      "data-ocid": "checkout-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => navigate({ to: "/cart" }),
            className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors mb-6",
            "data-ocid": "checkout-back",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              "Back to cart"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground mb-8", children: "Checkout" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSubmit,
              className: "lg:col-span-2 space-y-6",
              "data-ocid": "checkout-form",
              noValidate: true,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-foreground mb-5 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-accent" }),
                    "Shipping Information"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fullName", children: "Full Name *" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "fullName",
                          value: form.fullName,
                          onChange: update("fullName"),
                          placeholder: "Jane Doe",
                          className: `mt-1 ${errors.fullName ? "border-destructive" : ""}`,
                          "data-ocid": "checkout-fullname"
                        }
                      ),
                      errors.fullName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.fullName })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email *" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "email",
                          type: "email",
                          value: form.email,
                          onChange: update("email"),
                          placeholder: "jane@example.com",
                          className: `mt-1 ${errors.email ? "border-destructive" : ""}`,
                          "data-ocid": "checkout-email"
                        }
                      ),
                      errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.email })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", children: "Phone" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "phone",
                          type: "tel",
                          value: form.phone,
                          onChange: update("phone"),
                          placeholder: "+1 555 000 0000",
                          className: "mt-1",
                          "data-ocid": "checkout-phone"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addressLine1", children: "Street Address *" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "addressLine1",
                          value: form.addressLine1,
                          onChange: update("addressLine1"),
                          placeholder: "123 Main St",
                          className: `mt-1 ${errors.addressLine1 ? "border-destructive" : ""}`,
                          "data-ocid": "checkout-address"
                        }
                      ),
                      errors.addressLine1 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.addressLine1 })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addressLine2", children: "Apartment, suite, etc." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "addressLine2",
                          value: form.addressLine2,
                          onChange: update("addressLine2"),
                          placeholder: "Apt 4B (optional)",
                          className: "mt-1",
                          "data-ocid": "checkout-address2"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "city", children: "City *" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "city",
                          value: form.city,
                          onChange: update("city"),
                          placeholder: "New York",
                          className: `mt-1 ${errors.city ? "border-destructive" : ""}`,
                          "data-ocid": "checkout-city"
                        }
                      ),
                      errors.city && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.city })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "state", children: "State / Province *" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "state",
                          value: form.state,
                          onChange: update("state"),
                          placeholder: "NY",
                          className: `mt-1 ${errors.state ? "border-destructive" : ""}`,
                          "data-ocid": "checkout-state"
                        }
                      ),
                      errors.state && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.state })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "postalCode", children: "ZIP / Postal Code *" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "postalCode",
                          value: form.postalCode,
                          onChange: update("postalCode"),
                          placeholder: "10001",
                          className: `mt-1 ${errors.postalCode ? "border-destructive" : ""}`,
                          "data-ocid": "checkout-zip"
                        }
                      ),
                      errors.postalCode && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.postalCode })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "country", children: "Country *" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "country",
                          value: form.country,
                          onChange: update("country"),
                          placeholder: "United States",
                          className: `mt-1 ${errors.country ? "border-destructive" : ""}`,
                          "data-ocid": "checkout-country"
                        }
                      ),
                      errors.country && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.country })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    disabled: isSubmitting,
                    className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2 transition-smooth",
                    size: "lg",
                    "data-ocid": "checkout-submit",
                    children: isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border-2 border-accent-foreground border-t-transparent animate-spin" }),
                      "Placing Order..."
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" }),
                      "Place Order · ",
                      formatPrice(totalPrice())
                    ] })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl p-6 sticky top-32",
              "data-ocid": "checkout-summary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-4", children: "Order Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 mb-4", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex justify-between text-sm",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium truncate", children: item.product.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs", children: [
                          item.selectedSize,
                          " · qty ",
                          item.quantity
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold ml-3 shrink-0", children: formatPrice(item.product.price * item.quantity) })
                    ]
                  },
                  `${item.product.id}-${item.selectedSize}-${item.selectedColor}`
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: "Free" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold text-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(totalPrice()) })
                ] })
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
export {
  Checkout
};
