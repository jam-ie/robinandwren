"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import catalog from "@/lib/catalog";
import { calcOrder } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";

type Item = { key: string; productId: string; design: string; quantity: number };
type Contact = { name: string; email: string; phone: string; address: string; city: string; state: string; zip: string; notes: string };

const EMPTY_CONTACT: Contact = { name: "", email: "", phone: "", address: "", city: "", state: "VT", zip: "", notes: "" };
const STORAGE_KEY = "rw-order-draft";

function mkItem(productId = "", design = "", quantity = 1): Item {
  return { key: Math.random().toString(36).slice(2), productId, design, quantity };
}

function firstDesign(productId: string) {
  return catalog.find((p) => p.id === productId)?.designs?.[0]?.name ?? "";
}

const label = "block font-body text-xs tracking-widest uppercase text-navy/50 mb-1.5";
const input = "w-full border border-paper-deeper bg-white font-body text-sm text-navy px-4 py-3 focus:outline-none focus:border-navy/40 placeholder:text-navy/30";

export default function OrderForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [contact, setContact] = useState<Contact>(EMPTY_CONTACT);
  const [items, setItems] = useState<Item[]>([mkItem()]);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Restore draft and handle URL prefill
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const { contact: c, items: i } = JSON.parse(saved);
        if (c) setContact(c);
        if (i?.length) setItems(i);
      }
    } catch {}

    const pid = searchParams.get("product");
    const design = searchParams.get("design");
    if (pid) {
      const d = design ?? firstDesign(pid);
      setItems((prev) =>
        prev.length === 1 && !prev[0].productId
          ? [mkItem(pid, d)]
          : [...prev, mkItem(pid, d)]
      );
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist draft
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ contact, items })); } catch {}
  }, [contact, items]);

  function setC(patch: Partial<Contact>) {
    setContact((c) => ({ ...c, ...patch }));
  }

  function updateItem(key: string, patch: Partial<Item>) {
    setItems((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item;
        const next = { ...item, ...patch };
        if (patch.productId && patch.productId !== item.productId) {
          next.design = firstDesign(patch.productId);
        }
        return next;
      })
    );
  }

  const validItems = items.filter((i) => i.productId && i.quantity > 0);
  const pricedItems = validItems.map((i) => ({
    product: catalog.find((p) => p.id === i.productId)!,
    design: i.design || null,
    quantity: i.quantity,
  }));
  const summary = pricedItems.length > 0 ? calcOrder(pricedItems) : null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validItems.length) return;
    const honeypot = (e.currentTarget.querySelector('[name="website"]') as HTMLInputElement)?.value;
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...contact,
          items: pricedItems.map(({ product, design, quantity }) => ({ productId: product.id, design, quantity })),
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      router.push("/order/thank-you");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10 max-w-2xl mx-auto">
      {/* Honeypot */}
      <input name="website" type="text" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {/* Contact */}
      <div className="space-y-4">
        <h2 className="font-heading text-2xl font-light text-navy">Your Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className={label}>Name *</label>
            <input type="text" required value={contact.name} onChange={(e) => setC({ name: e.target.value })} className={input} placeholder="Full name" />
          </div>
          <div>
            <label className={label}>Email *</label>
            <input type="email" required value={contact.email} onChange={(e) => setC({ email: e.target.value })} className={input} placeholder="you@example.com" />
          </div>
          <div>
            <label className={label}>Phone <span className="text-navy/30">(optional)</span></label>
            <input type="tel" value={contact.phone} onChange={(e) => setC({ phone: e.target.value })} className={input} placeholder="(802) 555-0100" />
          </div>
        </div>
      </div>

      {/* Shipping */}
      <div className="space-y-4">
        <h2 className="font-heading text-2xl font-light text-navy">Ship To</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className={label}>Street Address *</label>
            <input type="text" required value={contact.address} onChange={(e) => setC({ address: e.target.value })} className={input} placeholder="123 Main Street" />
          </div>
          <div>
            <label className={label}>City *</label>
            <input type="text" required value={contact.city} onChange={(e) => setC({ city: e.target.value })} className={input} placeholder="Woodstock" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>State *</label>
              <input type="text" required maxLength={2} value={contact.state} onChange={(e) => setC({ state: e.target.value.toUpperCase() })} className={input} placeholder="VT" />
            </div>
            <div>
              <label className={label}>ZIP *</label>
              <input type="text" required value={contact.zip} onChange={(e) => setC({ zip: e.target.value })} className={input} placeholder="05091" />
            </div>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-4">
        <h2 className="font-heading text-2xl font-light text-navy">Your Order</h2>
        <div className="space-y-3">
          {items.map((item) => {
            const product = catalog.find((p) => p.id === item.productId);
            return (
              <div key={item.key} className="bg-paper-dark p-4 space-y-3">
                <div>
                  <label className={label}>Product</label>
                  <select value={item.productId} onChange={(e) => updateItem(item.key, { productId: e.target.value })} className={input}>
                    <option value="">— Select a product —</option>
                    {catalog.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} — {formatPrice(p.unitPrice)} {p.unitLabel}
                        {p.bundleRules?.[0] ? ` (${p.bundleRules[0].label})` : ""}
                      </option>
                    ))}
                  </select>
                </div>

                {product?.designs && product.designs.length > 0 && (
                  <div>
                    <label className={label}>Design</label>
                    <select value={item.design} onChange={(e) => updateItem(item.key, { design: e.target.value })} className={input}>
                      {product.designs.map((d) => (
                        <option key={d.name} value={d.name}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className={label + " mb-0"}>Qty</span>
                    <div className="flex items-center gap-1">
                      <button type="button" onClick={() => updateItem(item.key, { quantity: Math.max(1, item.quantity - 1) })} className="w-9 h-9 border border-paper-deeper bg-white text-navy text-lg flex items-center justify-center hover:border-navy/40 transition-colors">−</button>
                      <span className="font-body text-sm text-navy w-7 text-center">{item.quantity}</span>
                      <button type="button" onClick={() => updateItem(item.key, { quantity: item.quantity + 1 })} className="w-9 h-9 border border-paper-deeper bg-white text-navy text-lg flex items-center justify-center hover:border-navy/40 transition-colors">+</button>
                    </div>
                  </div>
                  {items.length > 1 && (
                    <button type="button" onClick={() => setItems((prev) => prev.filter((i) => i.key !== item.key))} className="font-body text-xs tracking-widest uppercase text-navy/40 hover:text-navy/70 transition-colors">
                      Remove
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <button type="button" onClick={() => setItems((prev) => [...prev, mkItem()])} className="font-body text-xs tracking-widest uppercase text-blue hover:text-blue-dark transition-colors border-b border-blue/40 pb-0.5">
          + Add another item
        </button>
      </div>

      {/* Notes */}
      <div>
        <label className={label}>Notes <span className="text-navy/30">(optional)</span></label>
        <p className="font-body text-xs text-navy/40 mb-2">Gift message, special requests, questions</p>
        <textarea rows={3} value={contact.notes} onChange={(e) => setC({ notes: e.target.value })} className={input + " resize-none"} placeholder="e.g. Please include a gift note: Happy Holidays from the Chandlers" />
      </div>

      {/* Summary */}
      {summary && (
        <div className="bg-paper-dark p-6 space-y-2">
          <h3 className="font-heading text-xl font-light text-navy mb-4">Order Estimate</h3>
          {summary.lines.map((line) => (
            <div key={line.productId} className="flex justify-between items-baseline gap-4">
              <span className="font-body text-sm text-navy">
                {line.title} <span className="text-navy/40 text-xs">({line.note})</span>
              </span>
              <span className="font-body text-sm text-navy shrink-0">{formatPrice(line.subtotal)}</span>
            </div>
          ))}
          <div className="border-t border-paper-deeper pt-3 flex justify-between items-baseline">
            <span className="font-body text-xs text-navy/50">Shipping ({summary.shippingNote})</span>
            <span className="font-body text-sm text-navy">{formatPrice(summary.shipping)}</span>
          </div>
          <div className="flex justify-between items-baseline pt-1">
            <span className="font-heading text-lg font-light text-navy">Estimated total</span>
            <span className="font-heading text-lg font-light text-navy">{formatPrice(summary.total)}</span>
          </div>
          <p className="font-body text-xs text-navy/50 leading-relaxed pt-2">
            Estimate only — Kathy will email you a Square invoice within 1 business day. Nothing is charged now.
          </p>
        </div>
      )}

      {status === "error" && (
        <p className="font-body text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting" || !validItems.length}
        className="w-full bg-blue text-paper font-body text-xs tracking-widest uppercase px-10 py-5 hover:bg-blue-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending…" : "Submit Order"}
      </button>

      <p className="font-body text-xs text-navy/40 text-center leading-relaxed pb-6">
        Made to order in Vermont — ships in 5–7 business days.
      </p>
    </form>
  );
}
