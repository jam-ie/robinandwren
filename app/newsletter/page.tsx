import type { Metadata } from "next";
import Image from "next/image";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Robin & Wren Studio — Newsletter",
  description:
    "Sign up for studio news, new artwork announcements, and seasonal collections from Robin & Wren Studio.",
};

export default function NewsletterPage() {
  return (
    <>
      <section className="bg-paper pt-10 pb-0 px-6 text-center">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-4">
          Stay in Touch
        </p>
        <h1 className="font-heading text-5xl md:text-6xl font-light text-navy mb-2">
          Newsletter
        </h1>
        <div className="flex justify-center">
          <Image
            src="/images/artwork/logo.png"
            alt=""
            width={120}
            height={110}
            className="object-contain opacity-70"
          />
        </div>
      </section>

      <section className="bg-paper-dark pb-16 px-6">
        <div className="max-w-lg mx-auto text-center">
          <p className="font-heading text-xl font-light italic text-navy/70 leading-relaxed mb-10 pt-10">
            Be the first to see new paintings, seasonal collections,
            and studio updates from Quechee, Vermont.
          </p>
          <NewsletterForm />
          <p className="font-body text-xs text-navy/40 mt-6">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </>
  );
}
