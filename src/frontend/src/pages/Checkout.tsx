import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Lock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateOrder } from "../hooks/useQueries";
import { useCartStore } from "../store/cartStore";

function formatPrice(cents: number) {
  return `₦${(cents / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

const EMPTY_FORM: CheckoutForm = {
  fullName: "",
  email: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
};

export function Checkout() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCartStore();
  const [form, setForm] = useState<CheckoutForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof CheckoutForm, string>>
  >({});
  const createOrder = useCreateOrder();

  if (items.length === 0) {
    navigate({ to: "/" });
    return null;
  }

  const update =
    (field: keyof CheckoutForm) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };

  const validate = (): boolean => {
    const required: (keyof CheckoutForm)[] = [
      "fullName",
      "email",
      "addressLine1",
      "city",
      "state",
      "postalCode",
      "country",
    ];
    const next: Partial<Record<keyof CheckoutForm, string>> = {};
    for (const key of required) {
      if (!form[key].trim()) next[key] = "This field is required";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    const orderItems = items.map((item) => ({
      productId: BigInt(item.product.id),
      quantity: BigInt(item.quantity),
      priceAtPurchase: BigInt(item.product.price),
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
          country: form.country,
        },
        items: orderItems,
      },
      {
        onSuccess: (confirmation) => {
          clearCart();
          navigate({
            to: "/order-confirmation/$orderId",
            params: { orderId: confirmation.orderId.toString() },
          });
        },
        onError: () => {
          toast.error("Failed to place order. Please try again.");
        },
      },
    );
  };

  const isSubmitting = createOrder.isPending;

  return (
    <div
      className="max-w-5xl mx-auto px-4 md:px-6 py-8"
      data-ocid="checkout-page"
    >
      <button
        type="button"
        onClick={() => navigate({ to: "/cart" })}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors mb-6"
        data-ocid="checkout-back"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to cart
      </button>

      <h1 className="font-display font-bold text-2xl text-foreground mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Shipping form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 space-y-6"
          data-ocid="checkout-form"
          noValidate
        >
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-display font-semibold text-foreground mb-5 flex items-center gap-2">
              <Lock className="w-4 h-4 text-accent" />
              Shipping Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={form.fullName}
                  onChange={update("fullName")}
                  placeholder="Jane Doe"
                  className={`mt-1 ${errors.fullName ? "border-destructive" : ""}`}
                  data-ocid="checkout-fullname"
                />
                {errors.fullName && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="jane@example.com"
                  className={`mt-1 ${errors.email ? "border-destructive" : ""}`}
                  data-ocid="checkout-email"
                />
                {errors.email && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+1 555 000 0000"
                  className="mt-1"
                  data-ocid="checkout-phone"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="addressLine1">Street Address *</Label>
                <Input
                  id="addressLine1"
                  value={form.addressLine1}
                  onChange={update("addressLine1")}
                  placeholder="123 Main St"
                  className={`mt-1 ${errors.addressLine1 ? "border-destructive" : ""}`}
                  data-ocid="checkout-address"
                />
                {errors.addressLine1 && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.addressLine1}
                  </p>
                )}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="addressLine2">Apartment, suite, etc.</Label>
                <Input
                  id="addressLine2"
                  value={form.addressLine2}
                  onChange={update("addressLine2")}
                  placeholder="Apt 4B (optional)"
                  className="mt-1"
                  data-ocid="checkout-address2"
                />
              </div>
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={form.city}
                  onChange={update("city")}
                  placeholder="New York"
                  className={`mt-1 ${errors.city ? "border-destructive" : ""}`}
                  data-ocid="checkout-city"
                />
                {errors.city && (
                  <p className="text-destructive text-xs mt-1">{errors.city}</p>
                )}
              </div>
              <div>
                <Label htmlFor="state">State / Province *</Label>
                <Input
                  id="state"
                  value={form.state}
                  onChange={update("state")}
                  placeholder="NY"
                  className={`mt-1 ${errors.state ? "border-destructive" : ""}`}
                  data-ocid="checkout-state"
                />
                {errors.state && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.state}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="postalCode">ZIP / Postal Code *</Label>
                <Input
                  id="postalCode"
                  value={form.postalCode}
                  onChange={update("postalCode")}
                  placeholder="10001"
                  className={`mt-1 ${errors.postalCode ? "border-destructive" : ""}`}
                  data-ocid="checkout-zip"
                />
                {errors.postalCode && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.postalCode}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="country">Country *</Label>
                <Input
                  id="country"
                  value={form.country}
                  onChange={update("country")}
                  placeholder="United States"
                  className={`mt-1 ${errors.country ? "border-destructive" : ""}`}
                  data-ocid="checkout-country"
                />
                {errors.country && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.country}
                  </p>
                )}
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2 transition-smooth"
            size="lg"
            data-ocid="checkout-submit"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-accent-foreground border-t-transparent animate-spin" />
                Placing Order...
              </span>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Place Order · {formatPrice(totalPrice())}
              </>
            )}
          </Button>
        </form>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div
            className="bg-card border border-border rounded-xl p-6 sticky top-32"
            data-ocid="checkout-summary"
          >
            <h2 className="font-display font-semibold text-foreground mb-4">
              Order Summary
            </h2>
            <ul className="space-y-3 mb-4">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex justify-between text-sm"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-foreground font-medium truncate">
                      {item.product.name}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {item.selectedSize} · qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-foreground font-semibold ml-3 shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <Separator className="my-3" />
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Shipping</span>
              <span className="text-accent font-semibold">Free</span>
            </div>
            <div className="flex justify-between font-display font-bold text-foreground">
              <span>Total</span>
              <span>{formatPrice(totalPrice())}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
