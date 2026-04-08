import { useQuery } from "@tanstack/react-query";
import { SAMPLE_PRODUCTS } from "../types";
import type { Category, Gender, Product } from "../types";

// Since the backend is still being developed, we use sample data as fallback.
// When backend methods are available via actor, replace the queryFn bodies.

export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => SAMPLE_PRODUCTS,
    staleTime: 1000 * 60 * 5,
  });
}

export function useProductsByGender(gender: Gender) {
  return useQuery<Product[]>({
    queryKey: ["products", "gender", gender],
    queryFn: async () => {
      if (gender === "all") return SAMPLE_PRODUCTS;
      return SAMPLE_PRODUCTS.filter(
        (p) => p.gender === gender || p.gender === "unisex",
      );
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useProductsByCategory(category: Category) {
  return useQuery<Product[]>({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      if (category === "all") return SAMPLE_PRODUCTS;
      return SAMPLE_PRODUCTS.filter((p) => p.category === category);
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useProduct(id: number) {
  return useQuery<Product | undefined>({
    queryKey: ["product", id],
    queryFn: async () => SAMPLE_PRODUCTS.find((p) => p.id === id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}

export function useSearchProducts(term: string) {
  return useQuery<Product[]>({
    queryKey: ["products", "search", term],
    queryFn: async () => {
      if (!term.trim()) return SAMPLE_PRODUCTS;
      const lower = term.toLowerCase();
      return SAMPLE_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower),
      );
    },
    staleTime: 1000 * 60 * 2,
  });
}

export function useFilteredProducts(
  gender: Gender,
  category: Category,
  searchTerm: string,
) {
  return useQuery<Product[]>({
    queryKey: ["products", "filtered", gender, category, searchTerm],
    queryFn: async () => {
      let results = [...SAMPLE_PRODUCTS];

      if (gender !== "all") {
        results = results.filter(
          (p) => p.gender === gender || p.gender === "unisex",
        );
      }
      if (category !== "all") {
        results = results.filter((p) => p.category === category);
      }
      if (searchTerm.trim()) {
        const lower = searchTerm.toLowerCase();
        results = results.filter(
          (p) =>
            p.name.toLowerCase().includes(lower) ||
            p.description.toLowerCase().includes(lower),
        );
      }

      return results;
    },
    staleTime: 1000 * 60 * 2,
  });
}
