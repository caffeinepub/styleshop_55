import type { backendInterface } from "../backend";
import {
  Variant_clothes_shoes_underwear,
  Variant_female_male_unisex,
  OrderStatus,
} from "../backend";

const sampleProducts = [
  {
    id: BigInt(1),
    inStock: true,
    name: "Classic White Tee",
    description: "A premium cotton classic white t-shirt, versatile and comfortable for everyday wear.",
    sizes: ["XS", "S", "M", "L", "XL"],
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
    gender: Variant_female_male_unisex.male,
    category: Variant_clothes_shoes_underwear.clothes,
    colors: ["White", "Black", "Gray"],
    price: BigInt(2999),
  },
  {
    id: BigInt(2),
    inStock: true,
    name: "Floral Summer Dress",
    description: "A light, breezy floral dress perfect for warm days and casual outings.",
    sizes: ["XS", "S", "M", "L"],
    imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    gender: Variant_female_male_unisex.female,
    category: Variant_clothes_shoes_underwear.clothes,
    colors: ["Pink", "Blue", "Yellow"],
    price: BigInt(4999),
  },
  {
    id: BigInt(3),
    inStock: true,
    name: "Leather Sneakers",
    description: "Sleek leather sneakers combining style and comfort for all-day wear.",
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop",
    gender: Variant_female_male_unisex.male,
    category: Variant_clothes_shoes_underwear.shoes,
    colors: ["White", "Black"],
    price: BigInt(8999),
  },
  {
    id: BigInt(4),
    inStock: true,
    name: "Strappy Heeled Sandals",
    description: "Elegant strappy sandals with a mid heel, ideal for both casual and dressy occasions.",
    sizes: ["36", "37", "38", "39", "40", "41"],
    imageUrl: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop",
    gender: Variant_female_male_unisex.female,
    category: Variant_clothes_shoes_underwear.shoes,
    colors: ["Nude", "Black", "Gold"],
    price: BigInt(6999),
  },
  {
    id: BigInt(5),
    inStock: true,
    name: "Cotton Boxer Briefs 3-Pack",
    description: "Soft, breathable cotton boxer briefs for all-day comfort. Pack of 3.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    imageUrl: "https://images.unsplash.com/photo-1639037568960-f14c8dfec7f0?w=400&h=500&fit=crop",
    gender: Variant_female_male_unisex.male,
    category: Variant_clothes_shoes_underwear.underwear,
    colors: ["Black", "Navy", "Gray"],
    price: BigInt(1999),
  },
  {
    id: BigInt(6),
    inStock: true,
    name: "Lace Bralette",
    description: "Delicate lace bralette offering comfort and elegance. A wardrobe essential.",
    sizes: ["XS", "S", "M", "L"],
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop",
    gender: Variant_female_male_unisex.female,
    category: Variant_clothes_shoes_underwear.underwear,
    colors: ["Black", "White", "Rose"],
    price: BigInt(2499),
  },
  {
    id: BigInt(7),
    inStock: true,
    name: "Slim Fit Chinos",
    description: "Modern slim-fit chinos crafted from stretch cotton for comfort and style.",
    sizes: ["28", "30", "32", "34", "36"],
    imageUrl: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop",
    gender: Variant_female_male_unisex.male,
    category: Variant_clothes_shoes_underwear.clothes,
    colors: ["Beige", "Navy", "Olive"],
    price: BigInt(5999),
  },
  {
    id: BigInt(8),
    inStock: false,
    name: "High-Waist Yoga Leggings",
    description: "Performance high-waist leggings with moisture-wicking fabric. Perfect for yoga and workouts.",
    sizes: ["XS", "S", "M", "L", "XL"],
    imageUrl: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop",
    gender: Variant_female_male_unisex.female,
    category: Variant_clothes_shoes_underwear.clothes,
    colors: ["Black", "Coral", "Gray"],
    price: BigInt(4499),
  },
];

export const mockBackend: backendInterface = {
  getProducts: async () => sampleProducts,

  getProduct: async (id: bigint) => sampleProducts.find((p) => p.id === id) ?? null,

  getProductsByCategory: async (category) =>
    sampleProducts.filter((p) => p.category === category),

  getProductsByGender: async (gender) =>
    sampleProducts.filter((p) => p.gender === gender || p.gender === Variant_female_male_unisex.unisex),

  getProductsByGenderAndCategory: async (gender, category) =>
    sampleProducts.filter(
      (p) => (p.gender === gender || p.gender === Variant_female_male_unisex.unisex) && p.category === category,
    ),

  searchProducts: async (term: string) => {
    const lower = term.toLowerCase();
    return sampleProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower),
    );
  },

  createOrder: async () => ({
    orderId: BigInt(1001),
    estimatedDelivery: "3-5 business days",
  }),

  getOrder: async (id: bigint) => ({
    id,
    status: OrderStatus.confirmed,
    total: BigInt(14997),
    timestamp: BigInt(Date.now()),
    shippingAddress: {
      fullName: "Jane Doe",
      addressLine1: "123 Fashion St",
      addressLine2: "",
      city: "New York",
      state: "NY",
      postalCode: "10001",
      country: "US",
    },
    items: [
      { productId: BigInt(1), quantity: BigInt(2), priceAtPurchase: BigInt(2999) },
      { productId: BigInt(3), quantity: BigInt(1), priceAtPurchase: BigInt(8999) },
    ],
  }),

  // Admin methods
  hasAdminPassword: async () => false,
  adminLogin: async () => ({ __kind__: "ok" as const, ok: { token: "mock-token" } }),
  adminLogout: async () => {},
  setAdminPassword: async () => ({ __kind__: "ok" as const, ok: null }),
  adminGetProducts: async () => sampleProducts,
  adminCreateProduct: async (_token, req) => ({
    id: BigInt(Date.now()),
    ...req,
  }),
  adminUpdateProduct: async () => ({ __kind__: "ok" as const, ok: null }),
  adminDeleteProduct: async () => ({ __kind__: "ok" as const, ok: null }),
  adminUploadImage: async () => ({ __kind__: "ok" as const, ok: { url: "" } }),
  getImage: async () => null,
};
