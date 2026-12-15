"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type CatalogProduct } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

function initialDesign(product: CatalogProduct, urlDesign: string | null): string | null {
  if (urlDesign && product.designs?.some((d) => d.name === urlDesign)) return urlDesign;
  return product.designs?.[0]?.name ?? null;
}

export default function ProductDetail({ product }: { product: CatalogProduct }) {
  const searchParams = useSearchParams();
  const [selectedDesign, setSelectedDesign] = useState(
    initialDesign(product, searchParams.get("design"))
  );

  const currentDesign = product.designs?.find((d) => d.name === selectedDesign);
  const displayImage = currentDesign?.image ?? product.image;

  const params = new URLSearchParams({ product: product.id });
  if (selectedDesign) params.set("design", selectedDesign);

  return (
    <div className="grid md:grid-cols-2 gap-14 items-start">
      {/* Image */}
      <div
        className="relative w-full bg-white shadow-md overflow-hidden"
        style={{ aspectRatio: "4/5" }}
      >
        {displayImage ? (
          <Image
            src={displayImage}
            fill
            className="object-contain p-6"
            alt={selectedDesign ?? product.title}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <p className="font-body text-xs text-navy/30 tracking-widest uppercase text-center px-8">
              Image coming soon
            </p>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="pt-2 space-y-6">
        <p className="font-body text-sm leading-7 text-navy/70">
          {product.description}
        </p>

        <div className="w-10 h-px bg-taupe" />

        {/* Design picker */}
        {product.designs && product.designs.length > 0 && (
          <div>
            <p className="font-body text-xs tracking-widest uppercase text-navy/50 mb-3">
              Design
            </p>
            <select
              value={selectedDesign ?? ""}
              onChange={(e) => setSelectedDesign(e.target.value)}
              className="w-full border border-paper-deeper bg-paper font-body text-sm text-navy px-4 py-3 focus:outline-none focus:border-navy/40 appearance-none cursor-pointer"
            >
              {product.designs.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Price */}
        <div>
          <p className="font-heading text-4xl font-light text-navy">
            {formatPrice(product.unitPrice)}
            <span className="font-body text-base font-normal text-navy/50 ml-2">
              {product.unitLabel}
            </span>
          </p>
          {product.bundleRules?.map((rule) => (
            <p key={rule.label} className="font-body text-sm text-blue mt-1.5">
              — or {rule.label}
            </p>
          ))}
        </div>

        {/* Add to order */}
        <Link
          href={`/order?${params.toString()}`}
          className="block w-full sm:w-auto text-center bg-blue text-paper font-body text-xs tracking-widest uppercase px-10 py-4 hover:bg-blue-dark transition-colors"
        >
          Add to Order
        </Link>

        <p className="font-body text-xs text-navy/50 leading-relaxed">
          Made to order in Vermont — ships in 5–7 business days.
        </p>
      </div>
    </div>
  );
}
