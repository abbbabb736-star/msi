"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/hooks/use-cart";
import { ShoppingCart, Menu, X, Search, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigation = [
    { name: "Bosh sahifa", href: "/" },
    { name: "Mahsulotlar", href: "/products" },
    { name: "Kategoriyalar", href: "/products" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full" style={{ background: "var(--card-bg)" }}>
      {/* Top bar */}
      <div style={{ background: "var(--primary)", color: "white" }} className="py-1.5 px-6 hidden md:block">
        <div className="mx-auto max-w-7xl flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3 h-3" />
              +998 90 000 00 00
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              Toshkent, O'zbekiston
            </span>
          </div>
          <span>Bepul yetkazib berish — 500,000 so'm dan yuqori buyurtmalarda</span>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b" style={{ borderColor: "var(--border)" }}>
        <nav className="mx-auto max-w-7xl px-6 py-3 flex items-center gap-4 justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white text-lg"
              style={{ background: "linear-gradient(135deg, var(--primary), #0041a8)" }}>
              T
            </div>
            <span className="text-xl font-bold hidden sm:block" style={{ color: "var(--foreground)" }}>
              Tech<span style={{ color: "var(--primary)" }}>Mart</span>
            </span>
          </Link>

          {/* Search bar - desktop */}
          <form onSubmit={handleSearch} className="flex-1 max-w-lg hidden md:flex">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Mahsulot qidirish..."
                className="w-full px-4 py-2.5 pl-10 rounded-lg border text-sm focus:outline-none focus:ring-2"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--background)",
                  color: "var(--foreground)",
                  ["--tw-ring-color" as any]: "var(--primary)",
                }}
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4" style={{ color: "var(--text-muted)" }} />
              <button
                type="submit"
                className="absolute right-2 top-1.5 px-3 py-1 rounded text-xs font-medium text-white"
                style={{ background: "var(--primary)" }}
              >
                Qidirish
              </button>
            </div>
          </form>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors"
                style={{
                  color: isActive(item.href) ? "var(--primary)" : "var(--foreground)",
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Mobile search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2 rounded-lg"
              style={{ color: "var(--foreground)" }}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm"
              style={{ background: "var(--primary-light)", color: "var(--primary)" }}
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:block">Savatcha</span>
              {itemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                  style={{ background: "var(--accent)" }}
                >
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg"
              style={{ color: "var(--foreground)" }}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile search */}
        {searchOpen && (
          <div className="md:hidden px-6 pb-3">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Mahsulot qidirish..."
                className="w-full px-4 py-2.5 pl-10 rounded-lg border text-sm focus:outline-none"
                style={{ borderColor: "var(--border)", background: "var(--background)" }}
                autoFocus
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4" style={{ color: "var(--text-muted)" }} />
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t" style={{ borderColor: "var(--border)", background: "var(--card-bg)" }}>
            <div className="px-6 py-4 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 px-3 rounded-lg text-sm font-medium"
                  style={{
                    color: isActive(item.href) ? "var(--primary)" : "var(--foreground)",
                    background: isActive(item.href) ? "var(--primary-light)" : "transparent",
                  }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
