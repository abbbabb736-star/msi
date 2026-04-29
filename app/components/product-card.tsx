"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types/database";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { useCart } from "@/app/hooks/use-cart";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const discountPercent = product.discount_price
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : 0;

  const displayPrice = product.discount_price || product.price;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (adding || product.stock === 0) return;
    setAdding(true);
    try {
      await addToCart(product, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div
      className="product-card group relative rounded-xl overflow-hidden flex flex-col"
      style={{
        background: "var(--card-bg)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative overflow-hidden bg-gray-50 block"
        style={{ aspectRatio: "1/1" }}
      >
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-4xl">
            📱
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {discountPercent > 0 && (
            <span
              className="text-white text-xs font-bold px-2 py-1 rounded-md"
              style={{ background: "var(--accent)" }}
            >
              -{discountPercent}%
            </span>
          )}
          {product.stock === 0 && (
            <span className="bg-gray-500 text-white text-xs font-medium px-2 py-1 rounded-md">
              Sotilgan
            </span>
          )}
          {product.is_featured && product.stock > 0 && (
            <span className="text-white text-xs font-medium px-2 py-1 rounded-md"
              style={{ background: "var(--primary)" }}>
              ⭐ Top
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: "rgba(255,255,255,0.9)" }}
          onClick={(e) => e.preventDefault()}
        >
          <Heart className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
        </button>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title */}
        <Link href={`/products/${product.slug}`}>
          <h3
            className="text-sm font-semibold line-clamp-2 hover:text-blue-600 transition-colors leading-snug mb-2"
            style={{ color: "var(--foreground)" }}
          >
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-3 h-3"
                fill={i < Math.round(product.rating) ? "#fbbf24" : "#e5e7eb"}
                stroke="none"
              />
            ))}
          </div>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            {product.rating > 0 ? product.rating.toFixed(1) : "0"} ({product.reviews_count})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3 mt-auto">
          <span className="text-base font-bold" style={{ color: "var(--foreground)" }}>
            {displayPrice.toLocaleString("uz-UZ")} so'm
          </span>
          {product.discount_price && (
            <span className="text-xs line-through" style={{ color: "var(--text-muted)" }}>
              {product.price.toLocaleString("uz-UZ")} so'm
            </span>
          )}
        </div>

        {/* Stock */}
        <div className="text-xs mb-3" style={{ color: product.stock > 0 ? "var(--success)" : "#ef4444" }}>
          {product.stock > 0 ? `✓ ${product.stock} ta mavjud` : "✗ Mavjud emas"}
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0 || adding}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all"
          style={{
            background: added
              ? "var(--success)"
              : product.stock === 0
              ? "#e2e8f0"
              : "var(--primary)",
            color: product.stock === 0 ? "var(--text-muted)" : "white",
            cursor: product.stock === 0 ? "not-allowed" : "pointer",
          }}
        >
          <ShoppingCart className="w-4 h-4" />
          {added ? "Qo'shildi ✓" : adding ? "..." : "Savatchaga"}
        </button>
      </div>
    </div>
  );
}
