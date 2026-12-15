import catalog, { type CatalogProduct, type BundleRule } from "./catalog";

export type { CatalogProduct as Product };
export type { Design, BundleRule, CatalogProduct } from "./catalog";
export { shippingRates } from "./catalog";

export type ShopItem = {
  productId: string;
  category: CatalogProduct["category"];
  title: string;
  subtitle: string;
  image?: string;
  unitPrice: number;
  unitLabel: string;
  bundleRules?: BundleRule[];
  href: string;
};

export function flattenToShopItems(products: CatalogProduct[]): ShopItem[] {
  const items: ShopItem[] = [];
  for (const p of products) {
    if (p.designs && p.designs.length > 0) {
      for (const d of p.designs) {
        const params = new URLSearchParams({ design: d.name });
        items.push({
          productId: p.id,
          category: p.category,
          title: d.name,
          subtitle: p.title,
          image: d.image,
          unitPrice: p.unitPrice,
          unitLabel: p.unitLabel,
          bundleRules: p.bundleRules,
          href: `/shop/${p.id}?${params.toString()}`,
        });
      }
    } else {
      items.push({
        productId: p.id,
        category: p.category,
        title: p.title,
        subtitle: p.subtitle,
        image: p.image,
        unitPrice: p.unitPrice,
        unitLabel: p.unitLabel,
        bundleRules: p.bundleRules,
        href: p.id === "book" ? "/book" : `/shop/${p.id}`,
      });
    }
  }
  return items;
}

export async function getProducts(
  category: CatalogProduct["category"]
): Promise<CatalogProduct[]> {
  return catalog.filter((p) => p.category === category);
}

export async function getShopItems(
  category: CatalogProduct["category"]
): Promise<ShopItem[]> {
  return flattenToShopItems(catalog.filter((p) => p.category === category));
}

export async function getProduct(id: string): Promise<CatalogProduct | null> {
  return catalog.find((p) => p.id === id) ?? null;
}

export async function getAllProducts(): Promise<CatalogProduct[]> {
  return catalog;
}
