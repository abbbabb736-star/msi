"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getOrder } from "@/app/actions";
import { CheckCircle, Printer } from "lucide-react";

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setError("Buyurtma ID topilmadi");
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const data = await getOrder(parseInt(orderId));
        setOrder(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Buyurtma yuklanmadi"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-12 text-center">
        <p className="text-gray-600">Yuklanmoqda...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-12 text-center">
        <p className="text-red-600 text-lg mb-4">{error}</p>
        <Link
          href="/products"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Mahsulotlarga qaytish
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      {/* Success Message */}
      <div className="text-center mb-12">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Buyurtma qabul qilindi!
        </h1>
        <p className="text-gray-600 text-lg">
          Sizning buyurtmangiz muvaffaqiyatli berildi
        </p>
      </div>

      {/* Order Details */}
      <div className="bg-white rounded-lg p-8 mb-8 space-y-6">
        {/* Order Number */}
        <div className="text-center py-6 border-b">
          <p className="text-sm text-gray-600 mb-1">Buyurtma raqami</p>
          <p className="text-2xl font-bold text-gray-900 font-mono">
            {order.order_number}
          </p>
        </div>

        {/* Customer Info */}
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">
              Mijoz ma'lumotlari
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-medium">Ism:</span> {order.full_name}
              </p>
              <p>
                <span className="font-medium">Email:</span> {order.email}
              </p>
              <p>
                <span className="font-medium">Telefon:</span> {order.phone}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">
              Yetkazib berish manzili
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>{order.address}</p>
              <p>{order.city}{order.postal_code && `, ${order.postal_code}`}</p>
              <p>{order.country}</p>
            </div>
          </div>
        </div>

        {/* Items */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Buyurtma predmetlari</h3>
          <div className="space-y-2 border-t py-3">
            {order.items?.map((item: any, index: number) => (
              <div
                key={index}
                className="flex justify-between text-sm text-gray-600"
              >
                <span>
                  {item.product_name} x {item.quantity}
                </span>
                <span>
                  {(item.subtotal).toLocaleString("uz-UZ")} so'm
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="border-t pt-4 space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>Jami:</span>
            <span>{(order.subtotal).toLocaleString("uz-UZ")} so'm</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Yetkazib berish:</span>
            <span>{(order.shipping_cost || 0).toLocaleString("uz-UZ")} so'm</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Soliq:</span>
            <span>{(order.tax || 0).toLocaleString("uz-UZ")} so'm</span>
          </div>
          <div className="border-t pt-3 flex justify-between text-lg font-bold text-gray-900">
            <span>Jami:</span>
            <span>{(order.total).toLocaleString("uz-UZ")} so'm</span>
          </div>
        </div>

        {/* Status */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Status:</span>{" "}
            <span className="capitalize">
              {order.status === "pending"
                ? "Kutilmoqda"
                : order.status === "processing"
                ? "Berilmoqda"
                : order.status === "shipped"
                ? "Yuborildi"
                : order.status === "delivered"
                ? "Yetkazildi"
                : "Bekor qilindi"}
            </span>
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <button
          onClick={() => window.print()}
          className="flex items-center justify-center gap-2 border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
        >
          <Printer className="w-5 h-5" />
          Chop etish
        </button>
        <Link
          href="/products"
          className="flex items-center justify-center bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Mahsulotlarni davom etish
        </Link>
      </div>

      {/* Note */}
      <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-900">
        <p className="font-semibold mb-1">Eslatma:</p>
        <p>
          Buyurtmangiz haq ko'rinib qo'llandi. Siz buyurtmangiz haqida ma'lumotni
          elektron pochtangizga orasida qabul qilasiz.
        </p>
      </div>
    </div>
  );
}
