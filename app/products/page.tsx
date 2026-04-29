import { getProducts } from "@/app/actions";
import { ProductCard } from "@/app/components/product-card";
import { Search, SlidersHorizontal, Grid3X3, List } from "lucide-react";

export const revalidate = 3600;

const CATEGORIES = [
  { id: null, name: "Barchasi" },
  { id: 1, name: "Smartfonlar" },
  { id: 2, name: "Laptoplar" },
  { id: 3, name: "Smart soatlar" },
  { id: 4, name: "Quloqchinlar" },
  { id: 5, name: "Televizorlar" },
  { id: 6, name: "Aksessuarlar" },
];

interface Props {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const products = await getProducts();

  let filteredProducts = products.filter((product) => {
    let matches = true;

    if (params.search) {
      const searchLower = params.search.toLowerCase();
      matches =
        matches &&
        (product.name.toLowerCase().includes(searchLower) ||
          product.description?.toLowerCase().includes(searchLower) || false);
    }

    if (params.category && params.category !== "null") {
      matches = matches && product.category_id === parseInt(params.category);
    }

    return matches;
  });

  // Sort
  if (params.sort === "price_asc") {
    filteredProducts.sort((a, b) => (a.discount_price || a.price) - (b.discount_price || b.price));
  } else if (params.sort === "price_desc") {
    filteredProducts.sort((a, b) => (b.discount_price || b.price) - (a.discount_price || a.price));
  } else if (params.sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  const activeCategory = CATEGORIES.find(
    (c) => String(c.id) === params.category
  ) || CATEGORIES[0];

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-6" style={{ color: "var(--text-muted)" }}>
        <a href="/" style={{ color: "var(--primary)" }}>Bosh sahifa</a>
        <span>/</span>
        <span>Mahsulotlar</span>
        {params.search && (
          <>
            <span>/</span>
            <span>&ldquo;{params.search}&rdquo;</span>
          </>
        )}
      </nav>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <div
            className="rounded-xl p-5 sticky top-24"
            style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
          >
            <h3 className="font-semibold mb-4 text-sm" style={{ color: "var(--foreground)" }}>Kategoriyalar</h3>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <a
                  key={String(cat.id)}
                  href={cat.id ? `/products?category=${cat.id}` : "/products"}
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors"
                  style={{
                    background:
                      activeCategory.id === cat.id ? "var(--primary-light)" : "transparent",
                    color:
                      activeCategory.id === cat.id ? "var(--primary)" : "var(--foreground)",
                    fontWeight: activeCategory.id === cat.id ? "600" : "400",
                  }}
                >
                  {cat.name}
                </a>
              ))}
            </div>

            <div className="border-t mt-6 pt-6" style={{ borderColor: "var(--border)" }}>
              <h3 className="font-semibold mb-4 text-sm" style={{ color: "var(--foreground)" }}>Narx bo'yicha</h3>
              <div className="space-y-1">
                {[
                  { label: "Arzondan qimmatga", value: "price_asc" },
                  { label: "Qimmatdan arzonga", value: "price_desc" },
                  { label: "Reyting bo'yicha", value: "rating" },
                ].map((opt) => (
                  <a
                    key={opt.value}
                    href={`/products?${new URLSearchParams({ ...params, sort: opt.value })}`}
                    className="flex items-center px-3 py-2 rounded-lg text-sm transition-colors"
                    style={{
                      background: params.sort === opt.value ? "var(--primary-light)" : "transparent",
                      color: params.sort === opt.value ? "var(--primary)" : "var(--foreground)",
                    }}
                  >
                    {opt.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
                {activeCategory.id ? activeCategory.name : "Barcha mahsulotlar"}
              </h1>
              <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                {filteredProducts.length} ta mahsulot topildi
              </p>
            </div>

            {/* Search */}
            <form className="flex-1 sm:max-w-xs ml-auto" action="/products">
              {params.category && (
                <input type="hidden" name="category" value={params.category} />
              )}
              <div className="relative">
                <input
                  type="text"
                  name="search"
                  placeholder="Qidirish..."
                  defaultValue={params.search || ""}
                  className="w-full px-4 py-2.5 pl-9 rounded-lg border text-sm focus:outline-none focus:ring-2"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--card-bg)",
                    color: "var(--foreground)",
                  }}
                />
                <Search
                  className="absolute left-3 top-2.5 w-4 h-4"
                  style={{ color: "var(--text-muted)" }}
                />
              </div>
            </form>
          </div>

          {/* Mobile categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6 lg:hidden">
            {CATEGORIES.map((cat) => (
              <a
                key={String(cat.id)}
                href={cat.id ? `/products?category=${cat.id}` : "/products"}
                className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                style={{
                  background:
                    activeCategory.id === cat.id ? "var(--primary)" : "var(--card-bg)",
                  color: activeCategory.id === cat.id ? "white" : "var(--foreground)",
                  border: "1px solid var(--border)",
                }}
              >
                {cat.name}
              </a>
            ))}
          </div>

          {/* Products grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div
              className="text-center py-16 rounded-xl"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
            >
              <span className="text-5xl mb-4 block">🔍</span>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                Mahsulot topilmadi
              </h3>
              <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
                {params.search
                  ? `"${params.search}" bo'yicha hech narsa topilmadi`
                  : "Bu kategoriyada mahsulot yo'q"}
              </p>
              <a
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white"
                style={{ background: "var(--primary)" }}
              >
                Barcha mahsulotlar
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
