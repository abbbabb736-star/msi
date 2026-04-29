"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Send } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: "#0f172a", color: "#94a3b8" }}>
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white text-lg"
                style={{ background: "linear-gradient(135deg, #0052cc, #0041a8)" }}
              >
                T
              </div>
              <span className="text-xl font-bold text-white">
                Tech<span style={{ color: "#60a5fa" }}>Mart</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              O'zbekistondagi eng yaxshi elektronika do'koni. Rasmiy kafolat va tez yetkazib berish.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Send, label: "Telegram" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{ background: "rgba(255,255,255,0.07)" }}
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-white mb-4">Sahifalar</h4>
            <div className="space-y-2.5">
              {[
                { name: "Bosh sahifa", href: "/" },
                { name: "Mahsulotlar", href: "/products" },
                { name: "Savatcham", href: "/cart" },
                { name: "Buyurtmalarim", href: "#" },
                { name: "Biz haqimizda", href: "#" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Yordam</h4>
            <div className="space-y-2.5">
              {[
                "Ko'p beriladigan savollar",
                "Qaytarish siyosati",
                "Yetkazib berish",
                "Kafolat shartlari",
                "Maxfiylik siyosati",
              ].map((item) => (
                <a key={item} href="#" className="block text-sm hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Bog'lanish</h4>
            <div className="space-y-3">
              <a href="tel:+998900000000" className="flex items-center gap-3 text-sm hover:text-white transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: "#60a5fa" }} />
                +998 90 000 00 00
              </a>
              <a href="mailto:info@techmart.uz" className="flex items-center gap-3 text-sm hover:text-white transition-colors">
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: "#60a5fa" }} />
                info@techmart.uz
              </a>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#60a5fa" }} />
                Toshkent, Chilonzor tumani, Mustaqillik ko'chasi 20
              </div>
            </div>

            {/* Working hours */}
            <div
              className="mt-5 p-3 rounded-lg text-xs"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <div className="font-medium text-white mb-1">Ish vaqti</div>
              <div>Dush–Shan: 09:00 – 20:00</div>
              <div>Yakshanba: 10:00 – 18:00</div>
            </div>
          </div>
        </div>

        <div
          className="border-t mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <p>© {currentYear} TechMart. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-4">
            {["Click", "Payme", "UzCard", "Humo"].map((pay) => (
              <span
                key={pay}
                className="px-3 py-1 rounded text-xs font-medium"
                style={{ background: "rgba(255,255,255,0.1)", color: "white" }}
              >
                {pay}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
