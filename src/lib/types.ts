import type { PaymentStatus } from "./payment";

export interface ProductImage {
  id: number;
  product_id: number;
  image_url: string;
  image_type: "catalog" | "lifestyle";
  is_primary: boolean;
  sort_order: number;
}
export interface Product {
  id: number;
  name: string;
  slug: string;
  category: "jackets" | "footwear" | "denim";
  price: number;
  description: string;
  color: string;
  sizes: string[];
  stock: number;
  created_at: string;
  images: ProductImage[];
}

export interface CartItemDTO {
  id: number;
  product_id: number;
  name: string;
  slug: string;
  category: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
  stock: number;
  image_url: string;
}

export interface OrderDTO {
  id: number;
  order_code: string;
  status: "MENUNGGU" | "DIPROSES" | "DIKIRIM" | "SELESAI";
  payment_method: string;
  payment_status: PaymentStatus;
  paid_at: string | null;
  payment_ref: string | null;
  shipping_method: string;
  shipping_name: string;
  shipping_email: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_postal: string | null;
  courier_notes: string | null;
  promo_code: string | null;
  subtotal: number;
  discount: number;
  shipping_cost: number;
  total: number;
  created_at: string;
  items: {
    id: number;
    product_id: number | null;
    product_name: string;
    image_url: string | null;
    size: string;
    unit_price: number;
    quantity: number;
  }[];
}
