import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CreateOrderRequest, OrderConfirmation } from "../backend";

function useBackendActor() {
  return useActor(createActor);
}

export function useGetOrder(id: bigint | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<OrderConfirmation | null>({
    queryKey: ["order", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const order = await actor.getOrder(id);
      if (!order) return null;
      return {
        orderId: order.id,
        estimatedDelivery: new Date(
          Date.now() + 5 * 24 * 60 * 60 * 1000,
        ).toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
        }),
      };
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateOrder() {
  const { actor, isFetching } = useBackendActor();

  return useMutation<OrderConfirmation, Error, CreateOrderRequest>({
    mutationFn: async (req: CreateOrderRequest) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      return actor.createOrder(req);
    },
  });
}
