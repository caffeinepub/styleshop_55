import { u as useQuery } from "./useQuery-CKcSTgOy.js";
import { i as SAMPLE_PRODUCTS } from "./index-cm9b_tQJ.js";
function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => SAMPLE_PRODUCTS.find((p) => p.id === id),
    enabled: !!id,
    staleTime: 1e3 * 60 * 5
  });
}
function useFilteredProducts(gender, category, searchTerm) {
  return useQuery({
    queryKey: ["products", "filtered", gender, category, searchTerm],
    queryFn: async () => {
      let results = [...SAMPLE_PRODUCTS];
      if (gender !== "all") {
        results = results.filter(
          (p) => p.gender === gender || p.gender === "unisex"
        );
      }
      if (category !== "all") {
        results = results.filter((p) => p.category === category);
      }
      if (searchTerm.trim()) {
        const lower = searchTerm.toLowerCase();
        results = results.filter(
          (p) => p.name.toLowerCase().includes(lower) || p.description.toLowerCase().includes(lower)
        );
      }
      return results;
    },
    staleTime: 1e3 * 60 * 2
  });
}
export {
  useProduct as a,
  useFilteredProducts as u
};
