import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ShopSubNav from "@/components/ShopSubNav";

const shopLinks = [
  { href: "/book",                     label: "Book" },
  { href: "/shop/prints",              label: "Prints" },
  { href: "/shop/cards",               label: "Cards" },
  { href: "/shop/tea-towels",          label: "Tea Towels" },
  { href: "/shop/ornaments-garland",   label: "Ornaments & Garland" },
  { href: "/shop/gift-tags-stickers",  label: "Gift Tags & Stickers" },
];

export const metadata: Metadata = {
  title: "Robin & Wren Studio — Gift Tags & Stickers",
  description: "Watercolor gift tag sets and sticker sheets by Kathy Chandler.",
};

export default async function GiftTagsStickersPage() {
  const products = await getProducts("gift-tags-stickers");

  return (
    <>
      <ShopSubNav links={shopLinks} />
      <section className="bg-paper pt-10 pb-10 px-6 text-center">
        <Link
          href="/shop"
          className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-4 hover:text-blue transition-colors inline-block py-2"
        >
          The Shop
        </Link>
        <h1 className="font-heading text-5xl md:text-6xl font-light text-navy mb-3">
          Gift Tags &amp; Stickers
        </h1>
        <p className="font-heading text-xl font-light italic text-navy/50">
          Gift tag sets of 8 — $12. Sticker sheets — $8.
        </p>
      </section>

      <section className="bg-paper-dark py-14 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
