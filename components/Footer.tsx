import Link from "next/link";
import Image from "next/image";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-paper border-t border-paper-deeper mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col items-center gap-8">
        {/* Newsletter signup */}
        <div className="w-full max-w-md text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-taupe mb-2">
            Stay in Touch
          </p>
          <p className="font-heading text-lg font-light text-navy mb-4">
            Studio news, new artwork &amp; seasonal collections
          </p>
          <NewsletterForm compact />
        </div>

        {/* Nest + tagline — desktop only */}
        <div className="hidden md:flex flex-col items-center gap-1">
          <Image
            src="/images/artwork/logo.png"
            alt="Robin & Wren Studio"
            width={48}
            height={44}
            className="object-contain opacity-80"
          />
          <p className="font-heading text-sm italic text-navy/50 leading-none">
            Painted in Vermont. Made to be treasured.
          </p>
        </div>

        {/* Bottom row */}
        <div className="w-full flex items-center justify-between">
          <Link href="/" className="hidden md:block font-heading text-xl font-light tracking-wide text-gray-700 hover:text-blue transition-colors">
            Robin &amp; Wren Studio
          </Link>
          <p className="font-body text-[10px] md:text-xs text-navy/40 tracking-wide">
            © 2026 Robin &amp; Wren Studio
          </p>
          <Image
            src="/images/artwork/logo.png"
            alt=""
            width={32}
            height={29}
            className="object-contain opacity-60 md:hidden"
          />
          <a
            href="https://www.instagram.com/robinandwrenstudio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[10px] md:text-xs tracking-widest uppercase text-navy/40 hover:text-navy/70 transition-colors"
          >
            @robinandwrenstudio
          </a>
        </div>
      </div>
    </footer>
  );
}
