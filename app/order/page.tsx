import type { Metadata } from "next";
import { Suspense } from "react";
import OrderForm from "./OrderForm";

export const metadata: Metadata = {
  title: "Robin & Wren Studio — Place an Order",
  description: "Order watercolor art, cards, tea towels, and more from Robin & Wren Studio. Made to order in Vermont.",
};

export default function OrderPage() {
  return (
    <>
      <section className="bg-paper py-16 px-6 text-center">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-4">
          Robin &amp; Wren Studio
        </p>
        <h1 className="font-heading text-5xl md:text-6xl font-light text-navy mb-3">
          Place an Order
        </h1>
        <p className="font-heading text-xl font-light italic text-navy/50">
          We&apos;ll email you a Square invoice within 1 business day. Nothing is charged now.
        </p>
      </section>

      <section className="bg-paper-dark py-14 px-6 pb-24">
        <Suspense>
          <OrderForm />
        </Suspense>
      </section>
    </>
  );
}
