import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <div className="text-6xl font-bold text-gray-900 mb-4">404</div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Sahifa topilmadi</h1>
      <p className="text-lg text-gray-600 mb-8">
        Afsuski, siz qidirgan sahifa mavjud emas.
      </p>
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Bosh sahifaga qaytish
        </Link>
        <p className="text-gray-600">yoki</p>
        <Link
          href="/products"
          className="inline-block text-blue-600 hover:underline font-semibold"
        >
          Mahsulotlarni ko'rish
        </Link>
      </div>
    </div>
  );
}
