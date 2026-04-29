export interface Category {
  id: number;
  name: string;
  description?: string;
  image_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  price: number;
  discount_price?: number | null;
  category_id?: number | null;
  image_url?: string | null;
  stock: number;
  rating: number;
  reviews_count: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  address?: string;
  city?: string;
  postal_code?: string;
  country?: string;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: number;
  user_id?: string | null;
  session_id?: string | null;
  product_id: number;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface CartItemWithProduct extends CartItem {
  products?: Product;
}

export interface Order {
  id: number;
  order_number: string;
  user_id?: string | null;
  email: string;
  full_name: string;
  phone?: string;
  address: string;
  city: string;
  postal_code?: string;
  country?: string;
  items: OrderItemData[];
  subtotal: number;
  shipping_cost: number;
  tax: number;
  total: number;
  status: OrderStatus;
  payment_method?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  price: number;
  quantity: number;
  subtotal: number;
  created_at: string;
}

export interface OrderItemData {
  product_id: number;
  product_name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface Review {
  id: number;
  product_id: number;
  user_id?: string | null;
  rating: number;
  comment?: string;
  created_at: string;
  updated_at: string;
}

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export interface CartContextType {
  items: CartItemWithProduct[];
  addToCart: (product: Product, quantity: number) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  total: number;
  itemCount: number;
}
