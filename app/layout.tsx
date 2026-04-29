import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/app/providers/cart-provider";
import { Header } from "@/app/components/header";
import { Footer } from "@/app/components/footer";

export const metadata: Metadata = {
  title: "TechMart — Elektronika do'koni",
  description: "O'zbekistondagi eng yaxshi elektronika mahsulotlari. Smartfonlar, laptoplar, gadjetlar va boshqa ko'plab mahsulotlar.",
  keywords: "elektronika, smartfon, laptop, gadjet, O'zbekiston",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="h-full">
      <body className="min-h-full flex flex-col" style={{ background: "var(--background)" }}>
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
