import type { backendInterface, AdminResult, CreateProductRequest } from "../backend";
import {
  Variant_female_male_unisex,
  OrderStatus,
} from "../backend";

// Extended interface to include methods being added by the backend
export interface ExtendedBackendInterface extends backendInterface {
  adminDeleteAllProducts(token: string): Promise<AdminResult>;
}

export const mockBackend: ExtendedBackendInterface = {
  getProducts: async () => [],

  getProduct: async (_id: bigint) => null,

  getProductsByCategory: async () => [],

  getProductsByGender: async () => [],

  getProductsByGenderAndCategory: async () => [],

  searchProducts: async (_term: string) => [],

  createOrder: async () => ({
    orderId: BigInt(1001),
    estimatedDelivery: "3-5 business days",
  }),

  getOrder: async (id: bigint) => ({
    id,
    status: OrderStatus.confirmed,
    total: BigInt(0),
    timestamp: BigInt(Date.now()),
    shippingAddress: {
      fullName: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
    },
    items: [],
  }),

  // Admin methods
  hasAdminPassword: async () => false,
  adminLogin: async () => ({ __kind__: "ok" as const, ok: { token: "mock-token" } }),
  adminLogout: async () => {},
  setAdminPassword: async () => ({ __kind__: "ok" as const, ok: null }),
  adminGetProducts: async () => [],
  adminCreateProduct: async (_token: string, req: CreateProductRequest) => ({
    id: BigInt(Date.now()),
    ...req,
  }),
  adminUpdateProduct: async () => ({ __kind__: "ok" as const, ok: null }),
  adminDeleteProduct: async () => ({ __kind__: "ok" as const, ok: null }),
  adminDeleteAllProducts: async () => ({ __kind__: "ok" as const, ok: null }),
  adminUploadImage: async () => ({ __kind__: "ok" as const, ok: { url: "/images/mock" } }),
  http_request: async () => ({ body: new Uint8Array(), headers: [], status_code: 200 }),
};
