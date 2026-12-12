import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Robin & Wren Studio — Order Received",
};

export default function ThankYouPage() {
  return (
    <section className="bg-paper min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-md">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-4">
          Order Received
        </p>
        <h1 className="font-heading text-4xl md:text-5xl font-light text-navy mb-6">
          Thank you!
        </h1>
        <p className="font-body text-sm leading-7 text-navy/70 mb-3">
          Your order has been sent to Kathy. You&apos;ll receive a confirmation email shortly, and a Square invoice within 1 business day.
        </p>
        <p className="font-body text-sm leading-7 text-navy/70 mb-10">
          Questions? Reply to your confirmation email or write to{" "}
          <a href="mailto:kathy@robinandwrenstudio.com" className="text-blue hover:underline">
            kathy@robinandwrenstudio.com
          </a>
          .
        </p>
        <Link
          href="/shop"
          className="inline-block bg-blue text-paper font-body text-xs tracking-widest uppercase px-10 py-4 hover:bg-blue-dark transition-colors"
        >
          Back to Shop
        </Link>
      </div>
    </section>
  );
}
