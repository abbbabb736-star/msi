"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/app/hooks/use-cart";
import { Trash2, ArrowLeft, ShoppingCart, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, total, isLoading } = useCart();

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p style={{ color: "var(--text-muted)" }}>Savatcha yuklanmoqda...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16">
        <div
          className="text-center py-16 rounded-2xl"
          style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
        >
          <ShoppingBag className="w-16 h-16 mx-auto mb-4" style={{ color: "#cbd5e1" }} />
          <h1 className="text-2xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
            Savatchingiz bo'sh
          </h1>
          <p className="mb-8" style={{ color: "var(--text-muted)" }}>
            Hali hech qanday mahsulot tanlamadingiz
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white"
            style={{ background: "var(--primary)" }}
          >
            <ArrowLeft className="w-5 h-5" />
            Xaridni boshlash
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--foreground)" }}>
          Savatcha ({items.length} mahsulot)
        </h1>
        <Link
          href="/products"
          className="text-sm font-medium flex items-center gap-1"
          style={{ color: "var(--primary)" }}
        >
          <ArrowLeft className="w-4 h-4" />
          Xaridni davom ettirish
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => {
            const product = item.products;
            const price = product?.discount_price || product?.price || 0;
            const itemTotal = price * item.quantity;

            return (
              <div
                key={item.id}
                className="flex gap-4 rounded-xl p-4"
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--border)",
                }}
              >
                {/* Image */}
                <Link href={`/products/${product?.slug}`}>
                  <div
                    className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0"
                  >
                    {product?.image_url ? (
                      <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-2xl">📱</div>
                    )}
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${product?.slug}`}>
                    <h3
                      className="font-semibold text-sm truncate hover:text-blue-600 transition-colors"
                      style={{ color: "var(--foreground)" }}
                    >
                      {product?.name}
                    </h3>
                  </Link>
                  <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    {price.toLocaleString("uz-UZ")} so'm / ta
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity */}
                    <div
                      className="flex items-center rounded-lg border overflow-hidden"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <button
                        onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors text-sm"
                        style={{ color: "var(--foreground)" }}
                      >
                        −
                      </button>
                      <span
                        className="w-8 text-center text-sm font-semibold"
                        style={{ color: "var(--foreground)" }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors text-sm"
                        style={{ color: "var(--foreground)" }}
                      >
                        +
                      </button>
                    </div>

                    {/* Total + remove */}
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-sm" style={{ color: "var(--foreground)" }}>
                        {itemTotal.toLocaleString("uz-UZ")} so'm
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product_id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div
            className="rounded-xl p-6 sticky top-24"
            style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
          >
            <h2 className="text-lg font-bold mb-5" style={{ color: "var(--foreground)" }}>
              Buyurtma xulosasi
            </h2>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm" style={{ color: "var(--text-muted)" }}>
                <span>Jami ({items.reduce((s, i) => s + i.quantity, 0)} ta):</span>
                <span>{total.toLocaleString("uz-UZ")} so'm</span>
              </div>
              <div className="flex justify-between text-sm" style={{ color: "var(--text-muted)" }}>
                <span>Yetkazib berish:</span>
                <span className="text-green-600 font-medium">Bepul</span>
              </div>
            </div>

            <div
              className="border-t pt-4 mb-5"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="flex justify-between font-bold text-lg" style={{ color: "var(--foreground)" }}>
                <span>Umumiy:</span>
                <span style={{ color: "var(--primary)" }}>{total.toLocaleString("uz-UZ")} so'm</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white mb-3"
              style={{ background: "var(--primary)" }}
            >
              <ShoppingCart className="w-5 h-5" />
              Buyurtma berish
            </Link>

            <Link
              href="/products"
              className="w-full flex items-center justify-center py-3 rounded-xl border text-sm font-medium transition-colors hover:bg-gray-50"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              Xaridni davom ettirish
            </Link>

            {/* Safety badges */}
            <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
              {["Click", "Payme", "Humo", "UzCard"].map((m) => (
                <span
                  key={m}
                  className="px-2.5 py-1 rounded text-xs font-medium"
                  style={{ background: "var(--background)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
