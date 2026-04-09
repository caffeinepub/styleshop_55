import { g as useQuery, l as useActor, m as createActor } from "./index-COTnOCh_.js";
import { u as useMutation } from "./useMutation-4HvwhX2D.js";
function useBackendActor() {
  return useActor(createActor);
}
function useGetOrder(id) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["order", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const order = await actor.getOrder(id);
      if (!order) return null;
      return {
        orderId: order.id,
        estimatedDelivery: new Date(
          Date.now() + 5 * 24 * 60 * 60 * 1e3
        ).toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric"
        })
      };
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function useCreateOrder() {
  const { actor, isFetching } = useBackendActor();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      return actor.createOrder(req);
    }
  });
}
export {
  useGetOrder as a,
  useCreateOrder as u
};
