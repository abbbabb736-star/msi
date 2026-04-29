"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/database";
import { useCart } from "@/app/hooks/use-cart";
import { Star, ShoppingCart, ArrowLeft, Check, Shield, Truck, RotateCcw, Share2 } from "lucide-react";
import { ProductCard } from "@/app/components/product-card";

interface Props {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetail({ product, relatedProducts }: Props) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      await addToCart(product, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 3000);
    } finally {
      setIsAdding(false);
    }
  };

  const displayPrice = product.discount_price || product.price;
  const discountPercent = product.discount_price
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : 0;

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b" style={{ borderColor: "var(--border)", background: "var(--card-bg)" }}>
        <div className="mx-auto max-w-7xl px-6 py-3 flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
          <Link href="/" className="hover:text-blue-600 transition-colors" style={{ color: "var(--primary)" }}>
            Bosh sahifa
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-blue-600 transition-colors" style={{ color: "var(--primary)" }}>
            Mahsulotlar
          </Link>
          <span>/</span>
          <span className="truncate max-w-xs" style={{ color: "var(--foreground)" }}>{product.name}</span>
        </div>
      </div>

      {/* Product Details */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Image */}
          <div>
            <div
              className="relative rounded-2xl overflow-hidden bg-gray-50"
              style={{ aspectRatio: "1/1" }}
            >
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="flex items-center justify-center h-full text-8xl">📱</div>
              )}
              {discountPercent > 0 && (
                <div
                  className="absolute top-4 right-4 px-3 py-1.5 rounded-lg font-bold text-sm text-white"
                  style={{ background: "var(--accent)" }}
                >
                  -{discountPercent}% chegirma
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5">
            {/* Title */}
            <div>
              <h1 className="text-2xl font-bold leading-snug" style={{ color: "var(--foreground)" }}>
                {product.name}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4"
                    fill={i < Math.round(product.rating) ? "#fbbf24" : "#e5e7eb"}
                    stroke="none"
                  />
                ))}
              </div>
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                {product.rating > 0 ? product.rating.toFixed(1) : "Baho yo'q"} ({product.reviews_count} sharh)
              </span>
            </div>

            {/* Price */}
            <div
              className="p-5 rounded-xl"
              style={{ background: "var(--primary-light)", border: "1px solid #c7d9f8" }}
            >
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-3xl font-bold" style={{ color: "var(--primary)" }}>
                  {displayPrice.toLocaleString("uz-UZ")} so'm
                </span>
                {product.discount_price && (
                  <span className="text-base line-through" style={{ color: "var(--text-muted)" }}>
                    {product.price.toLocaleString("uz-UZ")} so'm
                  </span>
                )}
              </div>
              {product.discount_price && (
                <div className="text-sm font-medium" style={{ color: "var(--success)" }}>
                  Tejash: {(product.price - product.discount_price).toLocaleString("uz-UZ")} so'm
                </div>
              )}
            </div>

            {/* Stock */}
            <div
              className="flex items-center gap-2 text-sm font-medium"
              style={{ color: product.stock > 0 ? "var(--success)" : "#ef4444" }}
            >
              {product.stock > 0 ? (
                <>
                  <Check className="w-4 h-4" />
                  {product.stock} ta mavjud — omborda bor
                </>
              ) : (
                "Sotib bo'lingan — hozir mavjud emas"
              )}
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {product.description}
              </p>
            )}

            {/* Quantity + Add to cart */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>Miqdor:</span>
                <div
                  className="flex items-center rounded-lg border overflow-hidden"
                  style={{ borderColor: "var(--border)" }}
                >
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center text-lg font-medium hover:bg-gray-50 transition-colors"
                    style={{ color: "var(--foreground)" }}
                  >
                    −
                  </button>
                  <span
                    className="w-12 text-center font-semibold text-sm"
                    style={{ color: "var(--foreground)" }}
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center text-lg font-medium hover:bg-gray-50 transition-colors"
                    style={{ color: "var(--foreground)" }}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || isAdding}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-semibold text-white transition-all"
                style={{
                  background: added
                    ? "var(--success)"
                    : product.stock === 0
                    ? "#94a3b8"
                    : "var(--primary)",
                  cursor: product.stock === 0 ? "not-allowed" : "pointer",
                }}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    Savatchaga qo'shildi!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    {isAdding ? "Qo'shilmoqda..." : "Savatchaga qo'shish"}
                  </>
                )}
              </button>

              {added && (
                <Link
                  href="/cart"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border font-medium text-sm transition-colors hover:bg-gray-50"
                  style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
                >
                  Savatchani ko'rish →
                </Link>
              )}

              <Link
                href="/products"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border font-medium text-sm transition-colors hover:bg-gray-50"
                style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
              >
                <ArrowLeft className="w-4 h-4" />
                Mahsulotlarga qaytish
              </Link>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Shield, label: "Kafolat", sub: "12 oy" },
                { icon: Truck, label: "Yetkazish", sub: "Tez" },
                { icon: RotateCcw, label: "Qaytarish", sub: "14 kun" },
              ].map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-center"
                  style={{ background: "var(--background)" }}
                >
                  <Icon className="w-5 h-5" style={{ color: "var(--primary)" }} />
                  <span className="text-xs font-semibold" style={{ color: "var(--foreground)" }}>{label}</span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>{sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section
          className="py-12 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
              O'xshash mahsulotlar
            </h2>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.slice(0, 4).map((relProduct) => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
