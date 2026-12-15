import Link from "next/link";
import Image from "next/image";
import { type ShopItem } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

function priceDisplay(item: ShopItem): string {
  const unit = `${formatPrice(item.unitPrice)} ${item.unitLabel}`;
  if (item.bundleRules && item.bundleRules.length > 0) {
    return `${unit} — ${item.bundleRules[0].label}`;
  }
  return unit;
}

export default function ProductCard({ item }: { item: ShopItem }) {
  return (
    <Link href={item.href} className="group block">
      <div className="bg-white shadow-sm group-hover:shadow-md transition-shadow duration-300">
        <div className="relative w-full h-64 bg-paper overflow-hidden">
          {item.image ? (
            <Image
              src={item.image}
              fill
              className="object-contain p-3 group-hover:scale-[1.03] transition-transform duration-500"
              alt={item.title}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <p className="font-body text-xs text-navy/30 tracking-widest uppercase text-center px-4">
                Image coming soon
              </p>
            </div>
          )}
        </div>
        <div className="px-4 pt-3 pb-4">
          <p className="font-body text-[10px] tracking-[0.2em] uppercase text-taupe mb-1">
            {item.subtitle}
          </p>
          <p className="font-heading text-lg font-light text-navy leading-tight">
            {item.title}
          </p>
          <p className="font-body text-sm text-navy/50 mt-1">
            {priceDisplay(item)}
          </p>
        </div>
      </div>
    </Link>
  );
}
