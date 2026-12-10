import catalog, { type CatalogProduct } from "./catalog";

export type { CatalogProduct as Product };
export type { Design, BundleRule, CatalogProduct } from "./catalog";
export { shippingRates } from "./catalog";

export async function getProducts(
  category: CatalogProduct["category"]
): Promise<CatalogProduct[]> {
  return catalog.filter((p) => p.category === category);
}

export async function getProduct(id: string): Promise<CatalogProduct | null> {
  return catalog.find((p) => p.id === id) ?? null;
}

export async function getAllProducts(): Promise<CatalogProduct[]> {
  return catalog;
}
