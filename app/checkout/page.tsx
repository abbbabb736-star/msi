"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/hooks/use-cart";
import { createOrder } from "@/app/actions";
import { ArrowLeft, ShieldCheck, Truck, Lock } from "lucide-react";

const UZBEK_CITIES = [
  "Toshkent", "Samarqand", "Buxoro", "Namangan", "Andijon",
  "Farg'ona", "Qo'qon", "Nukus", "Qarshi", "Termiz",
  "Jizzax", "Sirdaryo", "Navoiy", "Urganch",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    phone: "",
    address: "",
    city: "Toshkent",
    postalCode: "",
    country: "O'zbekiston",
  });

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
          Savatchingiz bo'sh
        </h1>
        <p className="mb-8" style={{ color: "var(--text-muted)" }}>
          Avval mahsulot tanlang
        </p>
        <Link
          href="/products"
          className="inline-block px-6 py-3 rounded-xl font-semibold text-white"
          style={{ background: "var(--primary)" }}
        >
          Mahsulotlarga qaytish
        </Link>
      </div>
    );
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const orderItems = items.map((item) => ({
        product_id: item.product_id,
        product_name: item.products?.name || "Noma'lum mahsulot",
        price: item.products?.discount_price || item.products?.price || 0,
        quantity: item.quantity,
        subtotal:
          (item.products?.discount_price || item.products?.price || 0) *
          item.quantity,
      }));

      const order = await createOrder(
        formData.email,
        formData.fullName,
        formData.phone,
        formData.address,
        formData.city,
        formData.postalCode,
        formData.country,
        orderItems,
        total
      );

      await clearCart();
      router.push(`/order-confirmation?orderId=${order.id}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Buyurtma berish xatosi"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all";
  const inputStyle = {
    borderColor: "var(--border)",
    background: "white",
    color: "var(--foreground)",
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--foreground)" }}>
          Buyurtma rasmiylashtirish
        </h1>
        <Link
          href="/cart"
          className="text-sm font-medium flex items-center gap-1"
          style={{ color: "var(--primary)" }}
        >
          <ArrowLeft className="w-4 h-4" />
          Savatchaga qaytish
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit}>
            {/* Contact info */}
            <div
              className="rounded-2xl p-6 mb-5"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
            >
              <h2 className="font-bold mb-5" style={{ color: "var(--foreground)" }}>
                📞 Aloqa ma'lumotlari
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-muted)" }}>
                    To'liq ism *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputClass}
                    style={inputStyle}
                    placeholder="Karimov Alisher"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Telefon raqam *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClass}
                    style={inputStyle}
                    placeholder="+998 90 000 00 00"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Email manzil *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    style={inputStyle}
                    placeholder="example@email.com"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Delivery address */}
            <div
              className="rounded-2xl p-6 mb-5"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
            >
              <h2 className="font-bold mb-5" style={{ color: "var(--foreground)" }}>
                📍 Yetkazib berish manzili
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Ko'cha manzili *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={inputClass}
                    style={inputStyle}
                    placeholder="Ko'cha, uy raqami, kvartira"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Shahar *
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={inputClass}
                    style={inputStyle}
                    required
                  >
                    {UZBEK_CITIES.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Pochta indeksi
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className={inputClass}
                    style={inputStyle}
                    placeholder="100000"
                  />
                </div>
              </div>
            </div>

            {/* Payment info */}
            <div
              className="rounded-2xl p-6 mb-5"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
            >
              <h2 className="font-bold mb-4" style={{ color: "var(--foreground)" }}>
                💳 To'lov usuli
              </h2>
              <div className="flex flex-wrap gap-3">
                {["Click", "Payme", "UzCard", "Humo", "Naqd pul"].map((method) => (
                  <div
                    key={method}
                    className="px-4 py-2.5 rounded-xl border text-sm font-medium cursor-pointer"
                    style={{
                      borderColor: method === "Click" ? "var(--primary)" : "var(--border)",
                      background: method === "Click" ? "var(--primary-light)" : "var(--background)",
                      color: method === "Click" ? "var(--primary)" : "var(--text-muted)",
                    }}
                  >
                    {method}
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs" style={{ color: "var(--text-muted)" }}>
                * Hozircha barcha to'lovlar yetkazib berganda qabul qilinadi
              </p>
            </div>

            {error && (
              <div className="rounded-xl p-4 mb-5 text-sm text-red-700 bg-red-50 border border-red-200">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white text-base"
              style={{
                background: isLoading ? "#94a3b8" : "var(--primary)",
                cursor: isLoading ? "not-allowed" : "pointer",
              }}
            >
              <Lock className="w-5 h-5" />
              {isLoading ? "Buyurtma berilmoqda..." : "Buyurtmani tasdiqlash"}
            </button>
          </form>
        </div>

        {/* Order summary */}
        <div>
          <div
            className="rounded-2xl p-6 sticky top-24"
            style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
          >
            <h2 className="font-bold mb-5" style={{ color: "var(--foreground)" }}>
              Buyurtma ({items.length} ta)
            </h2>

            <div className="space-y-3 mb-5 max-h-60 overflow-y-auto">
              {items.map((item) => {
                const product = item.products;
                const price = product?.discount_price || product?.price || 0;
                return (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                      {product?.image_url ? (
                        <Image
                          src={product.image_url}
                          alt={product.name || ""}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-lg">📱</div>
                      )}
                      <span
                        className="absolute -top-1 -right-1 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
                        style={{ background: "var(--primary)", fontSize: "10px" }}
                      >
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate" style={{ color: "var(--foreground)" }}>
                        {product?.name}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                        {(price * item.quantity).toLocaleString("uz-UZ")} so'm
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t pt-4 space-y-2" style={{ borderColor: "var(--border)" }}>
              <div className="flex justify-between text-sm" style={{ color: "var(--text-muted)" }}>
                <span>Jami:</span>
                <span>{total.toLocaleString("uz-UZ")} so'm</span>
              </div>
              <div className="flex justify-between text-sm" style={{ color: "var(--text-muted)" }}>
                <span>Yetkazib berish:</span>
                <span className="text-green-600 font-medium">Bepul</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-1" style={{ color: "var(--foreground)" }}>
                <span>Umumiy:</span>
                <span style={{ color: "var(--primary)" }}>{total.toLocaleString("uz-UZ")} so'm</span>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-5 space-y-2.5">
              {[
                { icon: ShieldCheck, text: "Xavfsiz to'lov tizimi" },
                { icon: Truck, text: "Kafolatli yetkazib berish" },
                { icon: Lock, text: "Ma'lumotlaringiz himoyalangan" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color: "var(--success)" }} />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
