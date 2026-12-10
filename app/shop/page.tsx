import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Robin & Wren Studio — Shop",
  description: "Watercolor art, cards, tea towels, ornaments, and more by Kathy Chandler. Made to order in Vermont.",
};

const sections = [
  {
    id: "book",
    label: "The Book",
    href: "/book",
    category: "book" as const,
    description: "Christmas in the Forest — a hand-illustrated watercolor children's book.",
  },
  {
    id: "prints",
    label: "Prints",
    href: "/shop/prints",
    category: "prints" as const,
    description: "5×7 art prints on archival paper. $15 each — or any 2 for $25.",
  },
  {
    id: "cards",
    label: "Cards",
    href: "/shop/cards",
    category: "cards" as const,
    description: "Christmas cards in 11 designs. $5 each — or any 6 for $25.",
  },
  {
    id: "tea-towels",
    label: "Tea Towels",
    href: "/shop/tea-towels",
    category: "tea-towels" as const,
    description: "Flour sack cotton tea towels in 7 watercolor designs. $25 each.",
  },
  {
    id: "ornaments-garland",
    label: "Ornaments & Garland",
    href: "/shop/ornaments-garland",
    category: "ornaments-garland" as const,
    description: "Paper ornaments ($10 each — any 3 for $25) and garland ($30).",
  },
  {
    id: "gift-tags-stickers",
    label: "Gift Tags & Stickers",
    href: "/shop/gift-tags-stickers",
    category: "gift-tags-stickers" as const,
    description: "Gift tag sets of 8 ($12) and matte vinyl sticker sheets ($8).",
  },
];

export default async function ShopPage() {
  const allSections = await Promise.all(
    sections.map(async (s) => ({
      ...s,
      products: await getProducts(s.category),
    }))
  );

  return (
    <>
      <section className="bg-paper pt-10 pb-12 px-6 text-center">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-4">
          Robin &amp; Wren Studio
        </p>
        <h1 className="font-heading text-5xl md:text-6xl font-light text-navy mb-4">
          The Shop
        </h1>
        <p className="font-heading text-xl font-light italic text-navy/50">
          Watercolor art for walls, tables, and the people you love.
        </p>
      </section>

      {/* Section anchor nav */}
      <nav className="sticky top-[73px] z-40 bg-white/95 backdrop-blur-sm border-b border-paper-deeper px-6">
        <div className="max-w-5xl mx-auto flex items-center gap-6 overflow-x-auto py-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="font-body text-xs tracking-widest uppercase text-navy/60 hover:text-navy transition-colors whitespace-nowrap"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {allSections.map(({ id, label, href, products, description }, i) => (
        <section
          key={id}
          id={id}
          className={`px-6 py-14 scroll-mt-28 ${i % 2 === 0 ? "bg-paper-dark" : "bg-paper"}`}
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex items-baseline justify-between mb-2">
              <h2 className="font-heading text-4xl md:text-5xl font-light text-navy">
                {label}
              </h2>
              <Link
                href={href}
                className="font-body text-xs tracking-widest uppercase text-navy/50 border-b border-navy/20 pb-0.5 hover:text-navy hover:border-navy/50 transition-colors shrink-0 ml-6"
              >
                View all
              </Link>
            </div>
            <p className="font-body text-sm text-navy/50 mb-8">{description}</p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
