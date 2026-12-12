import { type CatalogProduct, shippingRates } from "./catalog";

export type PricedItem = {
  product: CatalogProduct;
  design: string | null;
  quantity: number;
};

export type OrderLine = {
  productId: string;
  title: string;
  totalQty: number;
  subtotal: number;
  note: string;
};

export type OrderSummary = {
  lines: OrderLine[];
  itemsTotal: number;
  shipping: number;
  shippingNote: string;
  total: number;
};

export function calcOrder(items: PricedItem[]): OrderSummary {
  // Group by productId, summing quantities
  const grouped = new Map<string, { product: CatalogProduct; qty: number }>();
  for (const { product, quantity } of items) {
    const existing = grouped.get(product.id);
    if (existing) {
      existing.qty += quantity;
    } else {
      grouped.set(product.id, { product, qty: quantity });
    }
  }

  const lines: OrderLine[] = [];
  let itemsTotal = 0;
  let hasHeavy = false;

  for (const { product, qty } of grouped.values()) {
    if (product.category === "book" || product.category === "tea-towels") {
      hasHeavy = true;
    }

    const rule = product.bundleRules?.[0];
    let subtotal: number;
    let note: string;

    if (rule && qty >= rule.qty) {
      const bundles = Math.floor(qty / rule.qty);
      const remainder = qty % rule.qty;
      subtotal = bundles * rule.price + remainder * product.unitPrice;
      if (remainder === 0) {
        note = `${bundles} × ${rule.label}`;
      } else {
        note = `${bundles * rule.qty} at bundle price + ${remainder} × $${product.unitPrice / 100}`;
      }
    } else {
      subtotal = qty * product.unitPrice;
      note = `${qty} × $${product.unitPrice / 100}`;
    }

    itemsTotal += subtotal;
    lines.push({ productId: product.id, title: product.title, totalQty: qty, subtotal, note });
  }

  const shipping = hasHeavy ? shippingRates.withHeavy.price : shippingRates.paperOnly.price;
  const shippingNote = hasHeavy
    ? `${shippingRates.withHeavy.label} — order includes book or tea towel`
    : shippingRates.paperOnly.label;

  return { lines, itemsTotal, shipping, shippingNote, total: itemsTotal + shipping };
}
