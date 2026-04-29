import { getProductBySlug, getProductsByCategory } from "@/app/actions";
import { ProductDetail } from "@/app/products/product-detail";
import { notFound } from "next/navigation";

export const revalidate = 3600; // ISR: revalidate every hour

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);

  if (!product) {
    return {
      title: "Mahsulot topilmadi",
    };
  }

  return {
    title: product.name,
    description: product.description || "Elektronika mahsuloti",
    openGraph: {
      images: product.image_url ? [product.image_url] : [],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  try {
    const product = await getProductBySlug(slug);
    const relatedProducts = product.category_id
      ? await getProductsByCategory(product.category_id)
      : [];

    return (
      <ProductDetail
        product={product}
        relatedProducts={relatedProducts.filter((p) => p.id !== product.id)}
      />
    );
  } catch (error) {
    console.error("Failed to load product:", error);
    notFound();
  }
}
