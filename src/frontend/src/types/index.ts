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

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Aura Linen Blazer",
    description:
      "Tailored linen blazer with a relaxed fit. Perfect for smart-casual occasions.",
    price: 18900,
    gender: "female",
    category: "clothes",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Sand", "Ivory", "Slate"],
    imageUrl: "/assets/generated/product-women-blazer.dim_600x800.jpg",
    inStock: true,
    badge: "NEW",
  },
  {
    id: 2,
    name: "Apex Runner Sneakers",
    description:
      "Lightweight performance sneakers with breathable mesh upper and cushioned sole.",
    price: 14500,
    gender: "male",
    category: "shoes",
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: ["White/Grey", "Black/Red", "Navy"],
    imageUrl: "/assets/generated/product-men-sneakers.dim_600x800.jpg",
    inStock: true,
    badge: "NEW",
  },
  {
    id: 3,
    name: "Modal Lounge Bra Set",
    description:
      "Ultra-soft modal fabric for all-day comfort. Includes matching briefs.",
    price: 7800,
    gender: "female",
    category: "underwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Nude", "Forest"],
    imageUrl: "/assets/generated/product-women-bra-set.dim_600x800.jpg",
    inStock: true,
    badge: "NEW",
  },
  {
    id: 4,
    name: "Terra Chelsea Boots",
    description:
      "Genuine leather Chelsea boots with elastic side panels and stacked heel.",
    price: 22000,
    gender: "female",
    category: "shoes",
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: ["Black", "Cognac", "Taupe"],
    imageUrl: "/assets/generated/product-women-boots.dim_600x800.jpg",
    inStock: true,
    badge: "BESTSELLER",
  },
  {
    id: 5,
    name: "Classic Crew Tee",
    description:
      "Premium weight cotton tee with a structured boxy cut. A wardrobe essential.",
    price: 4500,
    gender: "male",
    category: "clothes",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White", "Olive", "Charcoal"],
    imageUrl: "/assets/generated/product-men-tee.dim_600x800.jpg",
    inStock: true,
    badge: "BESTSELLER",
  },
  {
    id: 6,
    name: "Boxer Brief 3-Pack",
    description:
      "Stretch-cotton boxer briefs with contoured pouch. Set of three in mixed colors.",
    price: 5400,
    gender: "male",
    category: "underwear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black/Grey/Navy", "White/Grey/Black"],
    imageUrl: "/assets/generated/product-men-boxers.dim_600x800.jpg",
    inStock: true,
    badge: "BESTSELLER",
  },
  {
    id: 7,
    name: "Fluid Midi Skirt",
    description:
      "Satin-finish midi skirt with side slit and elasticated waistband.",
    price: 9800,
    gender: "female",
    category: "clothes",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Champagne", "Midnight", "Blush"],
    imageUrl: "/assets/generated/product-women-skirt.dim_600x800.jpg",
    inStock: true,
    badge: "NEW",
  },
  {
    id: 8,
    name: "Drift Loafer",
    description:
      "Slip-on leather loafer with a chunky crepe sole. Smart and versatile.",
    price: 17500,
    gender: "male",
    category: "shoes",
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: ["Tan", "Black", "Burgundy"],
    imageUrl: "/assets/generated/product-men-loafers.dim_600x800.jpg",
    inStock: true,
    badge: "NEW",
  },
  {
    id: 9,
    name: "Seamless Sports Bra",
    description:
      "Medium-impact seamless sports bra with racerback design and removable pads.",
    price: 5500,
    gender: "female",
    category: "underwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Terracotta", "Sage"],
    imageUrl: "/assets/generated/product-women-sports-bra.dim_600x800.jpg",
    inStock: true,
  },
  {
    id: 10,
    name: "Relaxed Cargo Trouser",
    description:
      "Utility-inspired cargo trousers in brushed cotton twill with wide leg silhouette.",
    price: 11200,
    gender: "unisex",
    category: "clothes",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Khaki", "Black", "Stone"],
    imageUrl: "/assets/generated/product-unisex-cargo.dim_600x800.jpg",
    inStock: true,
  },
  {
    id: 11,
    name: "Platform Derby",
    description:
      "Leather platform derby with lace-up closure and sculptural sole.",
    price: 19800,
    gender: "female",
    category: "shoes",
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: ["Black", "White", "Burgundy"],
    imageUrl: "/assets/generated/product-women-derby.dim_600x800.jpg",
    inStock: true,
    badge: "NEW",
  },
  {
    id: 12,
    name: "Merino Knit Sweater",
    description:
      "100% merino wool sweater with ribbed hem and cuffs. Soft and temperature-regulating.",
    price: 14900,
    gender: "unisex",
    category: "clothes",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Camel", "Navy", "Oatmeal", "Forest"],
    imageUrl: "/assets/generated/product-unisex-sweater.dim_600x800.jpg",
    inStock: true,
    badge: "BESTSELLER",
  },
];
