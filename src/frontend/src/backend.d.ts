import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UpdateProductRequest {
    id: bigint;
    inStock: boolean;
    name: string;
    description: string;
    sizes: Array<string>;
    imageUrl: string;
    gender: Variant_female_male_unisex;
    category: Variant_clothes_shoes_underwear;
    colors: Array<string>;
    price: bigint;
}
export interface AdminLoginRequest {
    password: string;
}
export interface ShippingAddress {
    country: string;
    city: string;
    postalCode: string;
    fullName: string;
    state: string;
    addressLine1: string;
    addressLine2: string;
}
export interface OrderItem {
    productId: bigint;
    quantity: bigint;
    priceAtPurchase: bigint;
}
export interface ImageEntry {
    id: bigint;
    data: Uint8Array;
    mimeType: string;
}
export interface Order {
    id: bigint;
    status: OrderStatus;
    total: bigint;
    timestamp: bigint;
    shippingAddress: ShippingAddress;
    items: Array<OrderItem>;
}
export type AdminLoginResult = {
    __kind__: "ok";
    ok: {
        token: string;
    };
} | {
    __kind__: "err";
    err: string;
};
export interface CreateProductRequest {
    inStock: boolean;
    name: string;
    description: string;
    sizes: Array<string>;
    imageUrl: string;
    gender: Variant_female_male_unisex;
    category: Variant_clothes_shoes_underwear;
    colors: Array<string>;
    price: bigint;
}
export type UploadImageResult = {
    __kind__: "ok";
    ok: {
        url: string;
    };
} | {
    __kind__: "err";
    err: string;
};
export interface OrderConfirmation {
    estimatedDelivery: string;
    orderId: bigint;
}
export interface CreateOrderRequest {
    total: bigint;
    shippingAddress: ShippingAddress;
    items: Array<OrderItem>;
}
export type AdminResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface Product {
    id: bigint;
    inStock: boolean;
    name: string;
    description: string;
    sizes: Array<string>;
    imageUrl: string;
    gender: Gender;
    category: Category;
    colors: Array<string>;
    price: bigint;
}
export enum OrderStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    pending = "pending",
    delivered = "delivered",
    confirmed = "confirmed"
}
export enum Variant_clothes_shoes_underwear {
    clothes = "clothes",
    shoes = "shoes",
    underwear = "underwear"
}
export enum Variant_female_male_unisex {
    female = "female",
    male = "male",
    unisex = "unisex"
}
export interface backendInterface {
    adminCreateProduct(token: string, req: CreateProductRequest): Promise<Product>;
    adminDeleteProduct(token: string, id: bigint): Promise<AdminResult>;
    adminGetProducts(token: string): Promise<Array<Product>>;
    adminLogin(req: AdminLoginRequest): Promise<AdminLoginResult>;
    adminLogout(token: string): Promise<void>;
    adminUpdateProduct(token: string, req: UpdateProductRequest): Promise<AdminResult>;
    adminUploadImage(token: string, mimeType: string, data: Uint8Array): Promise<UploadImageResult>;
    createOrder(req: CreateOrderRequest): Promise<OrderConfirmation>;
    getImage(id: bigint): Promise<ImageEntry | null>;
    getOrder(id: bigint): Promise<Order | null>;
    getProduct(id: bigint): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getProductsByGender(gender: Gender): Promise<Array<Product>>;
    getProductsByGenderAndCategory(gender: Gender, category: Category): Promise<Array<Product>>;
    hasAdminPassword(): Promise<boolean>;
    searchProducts(term: string): Promise<Array<Product>>;
    setAdminPassword(token: string, newPassword: string): Promise<AdminResult>;
}
