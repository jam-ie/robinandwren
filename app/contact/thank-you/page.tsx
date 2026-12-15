import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Robin & Wren Studio — Message Sent",
};

export default function ContactThankYouPage() {
  return (
    <section className="bg-paper min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-md">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-4">
          Message Sent
        </p>
        <h1 className="font-heading text-4xl md:text-5xl font-light text-navy mb-6">
          Thank you!
        </h1>
        <p className="font-body text-sm leading-7 text-navy/70 mb-10">
          Kathy has received your message and will get back to you soon.
        </p>
        <Link
          href="/"
          className="inline-block bg-blue text-paper font-body text-xs tracking-widest uppercase px-10 py-4 hover:bg-blue-dark transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
