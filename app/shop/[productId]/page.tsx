import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getAllProducts } from "@/lib/products";
import ProductDetail from "@/components/ProductDetail";

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ productId: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ productId: string }>;
}): Promise<Metadata> {
  const { productId } = await params;
  const product = await getProduct(productId);
  if (!product) return {};
  return {
    title: `Robin & Wren Studio — ${product.title}`,
    description: product.description,
  };
}

const categoryLabels: Record<string, string> = {
  "book":                 "The Book",
  "prints":               "Prints",
  "cards":                "Cards",
  "tea-towels":           "Tea Towels",
  "ornaments-garland":    "Ornaments & Garland",
  "gift-tags-stickers":   "Gift Tags & Stickers",
};

const categoryHrefs: Record<string, string> = {
  "book":                 "/book",
  "prints":               "/shop/prints",
  "cards":                "/shop/cards",
  "tea-towels":           "/shop/tea-towels",
  "ornaments-garland":    "/shop/ornaments-garland",
  "gift-tags-stickers":   "/shop/gift-tags-stickers",
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const product = await getProduct(productId);
  if (!product) notFound();

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-paper border-b border-paper-deeper px-6 py-3">
        <div className="max-w-5xl mx-auto">
          <p className="font-body text-xs tracking-widest text-navy/40">
            <Link href="/shop" className="hover:text-navy transition-colors">
              Shop
            </Link>
            <span className="mx-2">·</span>
            <Link
              href={categoryHrefs[product.category]}
              className="hover:text-navy transition-colors"
            >
              {categoryLabels[product.category]}
            </Link>
            <span className="mx-2">·</span>
            <span className="text-navy/60">{product.title}</span>
          </p>
        </div>
      </div>

      <section className="bg-paper py-14 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-2">
              {product.subtitle}
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-light text-navy leading-tight">
              {product.title}
            </h1>
          </div>

          <Suspense>
            <ProductDetail product={product} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
