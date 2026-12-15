"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import Image from "next/image";

function ContactForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const defaultSubject = searchParams.get("subject") ?? "";

  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    if (data.website) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Something went wrong.");
      router.push("/contact/thank-you");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input name="website" type="text" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className="block font-body text-xs tracking-widest uppercase text-navy/60 mb-2">
            Name
          </label>
          <input
            type="text"
            name="name"
            required
            className="w-full bg-paper border border-paper-deeper px-4 py-3 font-body text-sm text-navy placeholder-navy/30 focus:outline-none focus:border-taupe transition-colors"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block font-body text-xs tracking-widest uppercase text-navy/60 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            className="w-full bg-paper border border-paper-deeper px-4 py-3 font-body text-sm text-navy placeholder-navy/30 focus:outline-none focus:border-taupe transition-colors"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div>
        <label className="block font-body text-xs tracking-widest uppercase text-navy/60 mb-2">
          Subject
        </label>
        <input
          type="text"
          name="subject"
          defaultValue={defaultSubject}
          className="w-full bg-paper border border-paper-deeper px-4 py-3 font-body text-sm text-navy placeholder-navy/30 focus:outline-none focus:border-taupe transition-colors"
          placeholder="What's on your mind?"
        />
      </div>

      <div>
        <label className="block font-body text-xs tracking-widest uppercase text-navy/60 mb-2">
          Message
        </label>
        <textarea
          name="message"
          required
          rows={7}
          className="w-full bg-paper border border-paper-deeper px-4 py-3 font-body text-sm text-navy placeholder-navy/30 focus:outline-none focus:border-taupe transition-colors resize-none"
          placeholder="Tell Kathy what you're looking for..."
        />
      </div>

      {status === "error" && (
        <p className="font-body text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">{errorMsg}</p>
      )}

      <div className="flex justify-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="bg-blue text-paper font-body text-xs tracking-widest uppercase px-10 py-4 hover:bg-blue-dark transition-colors disabled:opacity-50"
        >
          {status === "submitting" ? "Sending…" : "Send Message"}
        </button>
      </div>
    </form>
  );
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-paper pt-10 pb-0 px-6 text-center">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-4">
          Say Hello
        </p>
        <h1 className="font-heading text-5xl md:text-6xl font-light text-navy mb-2">
          Get in Touch
        </h1>
        <div className="flex justify-center">
          <Image src="/images/artwork/collage/tgiving-acorn.png" width={180} height={180} className="object-contain" alt="" />
        </div>
      </section>

      <section className="bg-paper-dark pb-10 px-6">
        <div className="max-w-2xl mx-auto">
          <p className="font-heading text-xl font-light italic text-navy/70 leading-relaxed mb-12 text-center pt-10">
            Whether you&apos;re interested in a piece, a commission, or just want to say hello —
            Kathy would love to hear from you.
          </p>
          <Suspense fallback={<div className="h-96 bg-paper-dark animate-pulse" />}>
            <ContactForm />
          </Suspense>
          <div className="mt-16 pt-12 border-t border-paper-deeper text-center">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-3">
              Studio Location
            </p>
            <p className="font-heading text-xl font-light text-navy">
              Quechee, Vermont
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
