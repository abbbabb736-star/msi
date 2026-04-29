"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Product, CartItemWithProduct } from "@/types/database";
import { supabase } from "@/lib/supabase";

interface CartContextType {
  items: CartItemWithProduct[];
  addToCart: (product: Product, quantity: number) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  total: number;
  itemCount: number;
  isLoading: boolean;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItemWithProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionId, setSessionId] = useState<string | null>(null);

  // Initialize session ID
  useEffect(() => {
    const id = sessionStorage.getItem("sessionId") || `session-${Date.now()}-${Math.random()}`;
    sessionStorage.setItem("sessionId", id);
    setSessionId(id);
    loadCart(id);
  }, []);

  const loadCart = async (session: string) => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("cart_items")
        .select("*, products(*)")
        .eq("session_id", session);

      if (error) throw error;
      setItems(data as CartItemWithProduct[] || []);
    } catch (error) {
      console.error("Failed to load cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (product: Product, quantity: number) => {
    if (!sessionId) return;

    try {
      // Check if item already exists
      const { data: existing } = await supabase
        .from("cart_items")
        .select("*")
        .eq("session_id", sessionId)
        .eq("product_id", product.id)
        .single();

      if (existing) {
        // Update quantity if exists
        await updateQuantity(product.id, existing.quantity + quantity);
      } else {
        // Add new item
        const { data, error } = await supabase
          .from("cart_items")
          .insert({
            session_id: sessionId,
            product_id: product.id,
            quantity,
          })
          .select("*, products(*)")
          .single();

        if (error) throw error;
        setItems([...items, data as CartItemWithProduct]);
      }
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  };

  const removeFromCart = async (productId: number) => {
    if (!sessionId) return;

    try {
      const { error } = await supabase
        .from("cart_items")
        .delete()
        .eq("session_id", sessionId)
        .eq("product_id", productId);

      if (error) throw error;
      setItems(items.filter((item) => item.product_id !== productId));
    } catch (error) {
      console.error("Failed to remove from cart:", error);
    }
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    if (!sessionId) return;

    try {
      if (quantity <= 0) {
        await removeFromCart(productId);
        return;
      }

      const { data, error } = await supabase
        .from("cart_items")
        .update({ quantity })
        .eq("session_id", sessionId)
        .eq("product_id", productId)
        .select("*, products(*)")
        .single();

      if (error) throw error;
      setItems(
        items.map((item) =>
          item.product_id === productId ? (data as CartItemWithProduct) : item
        )
      );
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const clearCart = async () => {
    if (!sessionId) return;

    try {
      const { error } = await supabase
        .from("cart_items")
        .delete()
        .eq("session_id", sessionId);

      if (error) throw error;
      setItems([]);
    } catch (error) {
      console.error("Failed to clear cart:", error);
    }
  };

  const total = items.reduce((sum, item) => {
    const product = item.products;
    const price = product?.discount_price || product?.price || 0;
    return sum + price * item.quantity;
  }, 0);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemCount,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
