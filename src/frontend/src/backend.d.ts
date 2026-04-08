import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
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
export interface OrderConfirmation {
    estimatedDelivery: string;
    orderId: bigint;
}
export interface CreateOrderRequest {
    total: bigint;
    shippingAddress: ShippingAddress;
    items: Array<OrderItem>;
}
export interface Order {
    id: bigint;
    status: OrderStatus;
    total: bigint;
    timestamp: bigint;
    shippingAddress: ShippingAddress;
    items: Array<OrderItem>;
}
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
export enum Category {
    clothes = "clothes",
    shoes = "shoes",
    underwear = "underwear"
}
export enum Gender {
    female = "female",
    male = "male",
    unisex = "unisex"
}
export enum OrderStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    pending = "pending",
    delivered = "delivered",
    confirmed = "confirmed"
}
export interface backendInterface {
    createOrder(req: CreateOrderRequest): Promise<OrderConfirmation>;
    getOrder(id: bigint): Promise<Order | null>;
    getProduct(id: bigint): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getProductsByGender(gender: Gender): Promise<Array<Product>>;
    getProductsByGenderAndCategory(gender: Gender, category: Category): Promise<Array<Product>>;
    searchProducts(term: string): Promise<Array<Product>>;
}
