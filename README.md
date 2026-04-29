# TechMart — Elektronika Internet Do'koni

Next.js 16 + Supabase + ISR bilan qurilgan to'liq ishlaydigan elektron tijorat platformasi.

## 🚀 Texnologiyalar

- **Next.js 16** — App Router, ISR (Incremental Static Regeneration)
- **Supabase** — PostgreSQL, Realtime, Row Level Security
- **Tailwind CSS 4** — Dizayn
- **TypeScript** — Type safety

## 📦 O'rnatish

### 1. Repozitoriyni klonlang

```bash
git clone <repo-url>
cd msi
npm install
```

### 2. Supabase loyihasi yarating

1. [supabase.com](https://supabase.com) ga kiring
2. "New project" tugmasini bosing
3. Loyiha nomini kiriting

### 3. Ma'lumotlar bazasini sozlang

Supabase dashboard → SQL Editor ga oching va `supabase-setup.sql` faylini ishga tushiring:

```sql
-- supabase-setup.sql faylini butunlay ko'chirib SQL Editor ga joylashtiring
```

### 4. Environment variables sozlash

`.env.example` dan `.env.local` yarating:

```bash
cp .env.example .env.local
```

`.env.local` faylini to'ldiring:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Kalitlarni **Settings → API** bo'limida topasiz.

### 5. Supabase RLS policies

`supabase-setup.sql` da quyidagi policies allaqachon mavjud:
- `cart_items` — Anonim foydalanuvchilar session_id orqali savatcha boshqarishi uchun
- `orders` — Buyurtma berish uchun (anon + authenticated)
- `products`, `categories` — Barchaga o'qish

Agar cart_items uchun insert xatolik bo'lsa, SQL Editorga qo'shing:

```sql
CREATE POLICY "cart_items_insert_anon"
ON public.cart_items FOR INSERT
TO authenticated, anon
WITH CHECK (true);

CREATE POLICY "cart_items_update_anon"
ON public.cart_items FOR UPDATE
TO authenticated, anon
USING (true);

CREATE POLICY "cart_items_delete_anon"
ON public.cart_items FOR DELETE
TO authenticated, anon
USING (true);

CREATE POLICY "cart_items_select_anon"
ON public.cart_items FOR SELECT
TO authenticated, anon
USING (true);
```

### 6. Test mahsulotlar qo'shing (ixtiyoriy)

```sql
INSERT INTO public.categories (name, description) VALUES
  ('Smartfonlar', 'Mobil telefonlar'),
  ('Laptoplar', 'Noutbuklar'),
  ('Smart soatlar', 'Aqlli soatlar');

INSERT INTO public.products (name, slug, description, price, discount_price, category_id, stock, rating, reviews_count, is_featured)
VALUES
  ('iPhone 15 Pro Max', 'iphone-15-pro-max', 'Apple iPhone 15 Pro Max 256GB', 17990000, 15990000, 1, 25, 4.9, 342, true),
  ('Samsung Galaxy S24 Ultra', 'samsung-galaxy-s24-ultra', 'Samsung Galaxy S24 Ultra 512GB', 16500000, null, 1, 18, 4.8, 215, true),
  ('MacBook Air M3', 'macbook-air-m3', 'Apple MacBook Air M3 256GB SSD 8GB RAM', 22990000, 20990000, 2, 12, 4.9, 189, true),
  ('Apple Watch Series 9', 'apple-watch-series-9', 'Apple Watch Series 9 45mm GPS', 5490000, 4990000, 3, 35, 4.7, 98, false);
```

### 7. Ishga tushiring

```bash
npm run dev
```

Brauzerda: `http://localhost:3000`

## 🏗️ Loyiha tuzilmasi

```
app/
├── page.tsx                 # Bosh sahifa (ISR, revalidate: 3600)
├── layout.tsx               # Umumiy layout
├── globals.css              # Global CSS + CSS variables
├── actions.ts               # Server actions (Supabase)
├── products/
│   ├── page.tsx             # Mahsulotlar ro'yxati (ISR)
│   ├── product-detail.tsx   # Mahsulot tafsiloti (Client)
│   └── [slug]/
│       └── page.tsx         # Dinamik mahsulot sahifasi (ISR)
├── cart/
│   └── page.tsx             # Savatcha (Client)
├── checkout/
│   └── page.tsx             # To'lov (Client)
├── order-confirmation/
│   └── page.tsx             # Buyurtma tasdiqlash (Client)
├── components/
│   ├── header.tsx           # Header
│   ├── footer.tsx           # Footer
│   └── product-card.tsx     # Mahsulot kartochkasi
├── providers/
│   └── cart-provider.tsx    # Cart context (Supabase)
└── hooks/
    └── use-cart.ts          # useCart hook
```

## ⚡ ISR (Incremental Static Regeneration)

Sahifalar har soatda avtomatik yangilanadi:

```typescript
export const revalidate = 3600; // 1 soat
```

Bu esa:
- Bosh sahifa: `force-static` + 1 soat revalidation
- Mahsulotlar sahifasi: 1 soat revalidation
- Mahsulot tafsiloti: 1 soat revalidation

## 🎨 Dizayn

CSS variables orqali boshqariladi (`globals.css`):

```css
:root {
  --primary: #0052cc;
  --accent: #ff6b00;
  --success: #00875a;
  --border: #e2e8f0;
  --card-bg: #ffffff;
  --background: #f8f9fb;
}
```

## 📱 Sahifalar

| Sahifa | URL | Tavsif |
|--------|-----|--------|
| Bosh sahifa | `/` | Hero, kategoriyalar, tavsiyalar |
| Mahsulotlar | `/products` | Ro'yxat, qidiruv, filtr |
| Mahsulot | `/products/[slug]` | Tafsilot, savatga qo'shish |
| Savatcha | `/cart` | Mahsulotlar, miqdor |
| Checkout | `/checkout` | Buyurtma shakli |
| Tasdiqlash | `/order-confirmation` | Muvaffaqiyat sahifasi |

## 🔧 Build

```bash
npm run build
npm run start
```

## 🌐 Deploy (Vercel)

1. [vercel.com](https://vercel.com) ga loyihani ulang
2. Environment variables qo'shing:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy tugmasini bosing
