import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Robin & Wren Studio — Place an Order",
  description: "Order watercolor art, cards, tea towels, and more from Robin & Wren Studio.",
};

export default function OrderPage() {
  return (
    <section className="bg-paper min-h-[60vh] flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-md">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-4">
          Order Form
        </p>
        <h1 className="font-heading text-4xl font-light text-navy mb-6">
          Coming Soon
        </h1>
        <p className="font-body text-sm leading-7 text-navy/70 mb-8">
          The online order form is on its way. In the meantime, email Kathy directly
          with what you&apos;d like and she&apos;ll send you a Square invoice.
        </p>
        <a
          href="mailto:kathy@robinandwrenstudio.com"
          className="inline-block bg-blue text-paper font-body text-xs tracking-widest uppercase px-10 py-4 hover:bg-blue-dark transition-colors"
        >
          kathy@robinandwrenstudio.com
        </a>
        <div className="mt-8">
          <Link
            href="/shop"
            className="font-body text-xs tracking-widest uppercase text-navy/50 border-b border-navy/20 pb-0.5 hover:text-navy hover:border-navy/50 transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    </section>
  );
}
