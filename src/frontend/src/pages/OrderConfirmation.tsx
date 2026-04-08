import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Package, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useGetOrder } from "../hooks/useQueries";

export function OrderConfirmation() {
  const { orderId } = useParams({ from: "/order-confirmation/$orderId" });

  // Try to fetch real order details from backend
  const orderId_bigint = orderId ? BigInt(orderId) : null;
  const { data: orderData, isLoading } = useGetOrder(orderId_bigint);

  const estimatedDate = new Date();
  estimatedDate.setDate(estimatedDate.getDate() + 5);
  const formattedDate = estimatedDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const deliveryDate = orderData?.estimatedDelivery ?? formattedDate;

  return (
    <div
      className="max-w-2xl mx-auto px-4 md:px-6 py-16 text-center"
      data-ocid="order-confirmation-page"
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
        className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-8"
      >
        <CheckCircle2 className="w-14 h-14 text-accent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h1 className="font-display font-bold text-3xl text-foreground mb-2">
          Order Confirmed!
        </h1>
        <p className="text-muted-foreground text-lg mb-8">
          Thank you for your purchase. Your order is being prepared.
        </p>

        <div className="bg-card border border-border rounded-2xl p-6 mb-8 text-left space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <Package className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Order Number
              </p>
              <p className="font-display font-bold text-foreground text-lg">
                #{orderId}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Estimated Delivery
              </p>
              {isLoading ? (
                <Skeleton className="h-5 w-40 mt-1" />
              ) : (
                <p className="font-display font-semibold text-foreground">
                  {deliveryDate}
                </p>
              )}
            </div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-8">
          Your order is confirmed and will be shipped soon. Use the order number
          above to track your delivery status.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <Button
              className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2 transition-smooth"
              size="lg"
              data-ocid="confirmation-continue-shopping"
            >
              Continue Shopping <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
