export type Gender = "male" | "female" | "unisex" | "all";
export type Category = "clothes" | "shoes" | "underwear" | "all";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  gender: Gender;
  category: Category;
  sizes: string[];
  colors: string[];
  imageUrl: string;
  inStock: boolean;
  badge?: "NEW" | "BESTSELLER";
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface OrderItem {
  productId: number;
  quantity: number;
  price: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Order {
  orderId: number;
  items: OrderItem[];
  total: number;
  shippingAddress: ShippingAddress;
  estimatedDelivery: string;
  createdAt: string;
}

export interface GenderFilter {
  label: string;
  value: Gender;
}

export interface CategoryFilter {
  label: string;
  value: Category;
}

export const GENDER_FILTERS: GenderFilter[] = [
  { label: "All", value: "all" },
  { label: "Female", value: "female" },
  { label: "Male", value: "male" },
  { label: "Unisex", value: "unisex" },
];

export const CATEGORY_FILTERS: CategoryFilter[] = [
  { label: "All", value: "all" },
  { label: "Clothes", value: "clothes" },
  { label: "Shoes", value: "shoes" },
  { label: "Underwear", value: "underwear" },
];

export const SAMPLE_PRODUCTS: Product[] = [];
