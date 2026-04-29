"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";
import type { Product, Order, OrderItemData } from "@/types/database";

// Product actions
export async function getProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getProducts error:", error.message);
    return [];
  }

  return data as Product[];
}

export async function getProductBySlug(slug: string) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Product;
}

export async function getProductsByCategory(categoryId: number) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("category_id", categoryId);

  if (error) {
    console.error("getProductsByCategory error:", error.message);
    return [];
  }

  return data as Product[];
}

export async function getFeaturedProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_featured", true)
    .limit(8);

  if (error) {
    console.error("getFeaturedProducts error:", error.message);
    return [];
  }

  return data as Product[];
}

// Order actions
export async function createOrder(
  email: string,
  fullName: string,
  phone: string,
  address: string,
  city: string,
  postalCode: string,
  country: string,
  items: OrderItemData[],
  subtotal: number,
  shippingCost: number = 0,
  tax: number = 0
) {
  const total = subtotal + shippingCost + tax;
  const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  const { data, error } = await supabase
    .from("orders")
    .insert({
      order_number: orderNumber,
      email,
      full_name: fullName,
      phone,
      address,
      city,
      postal_code: postalCode,
      country,
      items: items,
      subtotal,
      shipping_cost: shippingCost,
      tax,
      total,
      status: "pending",
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  // Create order items
  if (items.length > 0) {
    const orderItems = items.map((item) => ({
      order_id: data.id,
      product_id: item.product_id,
      product_name: item.product_name,
      price: item.price,
      quantity: item.quantity,
      subtotal: item.subtotal,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItems);

    if (itemsError) {
      console.error("order_items insert error:", itemsError.message);
    }
  }

  revalidatePath("/");
  return data as Order;
}

export async function getOrder(orderId: number) {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", orderId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Order;
}

export async function getOrderByNumber(orderNumber: string) {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("order_number", orderNumber)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Order;
}
