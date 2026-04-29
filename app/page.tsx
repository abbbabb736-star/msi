import Link from "next/link";
import Image from "next/image";
import { getFeaturedProducts, getProducts } from "@/app/actions";
import { ProductCard } from "@/app/components/product-card";
import { ArrowRight, Shield, Truck, RotateCcw, CreditCard, ChevronRight } from "lucide-react";

export const revalidate = 3600; // ISR: har soatda yangilanadi

const CATEGORIES = [
  { id: 1, name: "Smartfonlar", emoji: "📱", desc: "iPhone, Samsung, Xiaomi va boshqalar", color: "#e8f0fe" },
  { id: 2, name: "Laptoplar", emoji: "💻", desc: "MacBook, Dell, HP, Lenovo va boshqalar", color: "#e8f8f0" },
  { id: 3, name: "Smart soatlar", emoji: "⌚", desc: "Apple Watch, Galaxy Watch va boshqalar", color: "#fff3e8" },
  { id: 4, name: "Quloqchinlar", emoji: "🎧", desc: "AirPods, Sony, JBL va boshqalar", color: "#f3e8ff" },
  { id: 5, name: "Televizorlar", emoji: "📺", desc: "Samsung, LG, Sony smart TVlar", color: "#e8f5ff" },
  { id: 6, name: "Aksessuarlar", emoji: "🔌", desc: "Zaryadlovchilar, kabellar, qoplamalar", color: "#fff8e8" },
];

const FEATURES = [
  {
    icon: Truck,
    title: "Bepul yetkazib berish",
    desc: "500,000 so'm dan yuqori buyurtmalarda",
    color: "#e8f0fe",
    iconColor: "#0052cc",
  },
  {
    icon: Shield,
    title: "Kafolat",
    desc: "Barcha mahsulotlar rasmiy kafolat bilan",
    color: "#e8f8f0",
    iconColor: "#00875a",
  },
  {
    icon: RotateCcw,
    title: "14 kun qaytarish",
    desc: "Siz qoniqmasangiz, pulni qaytaramiz",
    color: "#fff3e8",
    iconColor: "#ff6b00",
  },
  {
    icon: CreditCard,
    title: "0% muddatli to'lov",
    desc: "24 oygacha bo'lib to'lash imkoniyati",
    color: "#f3e8ff",
    iconColor: "#7c3aed",
  },
];

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();
  const allProducts = await getProducts();
  const newArrivals = allProducts.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0052cc 0%, #0041a8 40%, #003380 100%)",
        }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-10"
            style={{ background: "white" }}
          />
          <div
            className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full opacity-5"
            style={{ background: "white" }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
                style={{ background: "rgba(255,255,255,0.15)", color: "white" }}
              >
                🔥 Yangi mahsulotlar keldi
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Eng yaxshi<br />
                <span style={{ color: "#93c5fd" }}>elektronika</span><br />
                mahsulotlari
              </h1>
              <p className="text-lg text-blue-100 mb-8 max-w-md leading-relaxed">
                O'zbekistondagi eng katta elektronika do'koni. Rasmiy kafolat va tez yetkazib berish.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-blue-900 hover:bg-blue-50 transition-colors"
                  style={{ background: "white" }}
                >
                  Xaridni boshlang <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#categories"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors"
                >
                  Kategoriyalar
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-3 gap-6">
                {[
                  { value: "10,000+", label: "Mahsulotlar" },
                  { value: "50,000+", label: "Mijozlar" },
                  { value: "4.9★", label: "Reyting" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-blue-200">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image area */}
            <div className="relative hidden lg:flex justify-center items-center">
              <div
                className="w-72 h-72 rounded-3xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)" }}
              >
                <span className="text-9xl">📱</span>
              </div>
              {/* Floating badges */}
              <div
                className="absolute -top-4 -right-4 px-4 py-2 rounded-xl shadow-lg text-sm font-semibold"
                style={{ background: "white", color: "#0052cc" }}
              >
                🔥 -30% chegirma
              </div>
              <div
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl shadow-lg text-sm font-semibold"
                style={{ background: "#00875a", color: "white" }}
              >
                ✓ Kafolat bor
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b" style={{ background: "white", borderColor: "var(--border)" }}>
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: feature.color }}>
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: feature.iconColor + "20" }}
                >
                  <feature.icon className="w-5 h-5" style={{ color: feature.iconColor }} />
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "var(--foreground)" }}>{feature.title}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{feature.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Kategoriyalar</h2>
            <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Eng ommabop toifalar</p>
          </div>
          <Link
            href="/products"
            className="flex items-center gap-1 text-sm font-medium"
            style={{ color: "var(--primary)" }}
          >
            Barchasini ko'rish <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group p-4 rounded-xl border flex flex-col items-center text-center hover:shadow-md transition-all"
              style={{
                background: cat.color,
                borderColor: "transparent",
              }}
            >
              <span className="text-3xl mb-2 group-hover:scale-110 transition-transform block">{cat.emoji}</span>
              <span className="font-semibold text-sm" style={{ color: "var(--foreground)" }}>{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-14 border-t" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
                ⭐ Tavsiyalangan mahsulotlar
              </h2>
              <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Eng yaxshi sotiladigan tovarlar</p>
            </div>
            <Link
              href="/products"
              className="flex items-center gap-1 text-sm font-medium"
              style={{ color: "var(--primary)" }}
            >
              Barchasini ko'rish <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section
          className="py-14"
          style={{ background: "var(--card-bg)", borderTop: "1px solid var(--border)" }}
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
                  🆕 Yangi kelganlar
                </h2>
                <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Eng so'nggi mahsulotlar</p>
              </div>
              <Link
                href="/products"
                className="flex items-center gap-1 text-sm font-medium"
                style={{ color: "var(--primary)" }}
              >
                Barchasini ko'rish <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div
          className="rounded-2xl p-10 text-center text-white relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}
        >
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-4 right-10 text-6xl opacity-10">📱</div>
            <div className="absolute bottom-4 left-10 text-6xl opacity-10">💻</div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl opacity-5">⌚</div>
          </div>
          <div className="relative">
            <h2 className="text-3xl font-bold mb-3">0% muddatli to'lov</h2>
            <p className="text-blue-200 text-lg mb-8 max-w-xl mx-auto">
              Barcha mahsulotlar uchun 6 oygacha 0% foizli muddatli to'lov imkoniyati mavjud
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold"
              style={{ background: "var(--primary)", color: "white" }}
            >
              Xaridni boshlash <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
