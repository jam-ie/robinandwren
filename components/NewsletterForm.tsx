"use client";

import { useState } from "react";

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, first_name: firstName || undefined }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Something went wrong.");
      setStatus("success");
      setEmail("");
      setFirstName("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <p className={`font-body text-sm text-navy/70 ${compact ? "" : "text-center py-4"}`}>
        You&apos;re on the list! Watch your inbox for updates from the studio.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "flex flex-col gap-3" : "space-y-4"}>
      <input name="website" type="text" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {!compact && (
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="First name (optional)"
          className="w-full bg-paper border border-paper-deeper px-4 py-3 font-body text-sm text-navy placeholder-navy/30 focus:outline-none focus:border-taupe transition-colors"
        />
      )}

      <div className={compact ? "flex gap-2" : "flex gap-3"}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Your email"
          className="flex-1 bg-paper border border-paper-deeper px-4 py-3 font-body text-sm text-navy placeholder-navy/30 focus:outline-none focus:border-taupe transition-colors"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="bg-blue text-paper font-body text-xs tracking-widest uppercase px-6 py-3 hover:bg-blue-dark transition-colors disabled:opacity-50 whitespace-nowrap"
        >
          {status === "submitting" ? "…" : compact ? "Join" : "Subscribe"}
        </button>
      </div>

      {status === "error" && (
        <p className="font-body text-xs text-red-700">{errorMsg}</p>
      )}
    </form>
  );
}
