"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["Fleet", "/fleet"],
  ["Services", "/services"],
  ["Quote", "/quote"],
  ["Book", "/booking"],
  ["Contact", "/contact"]
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/images/logo.png" width={58} height={58} alt="Reserve D&J Transportation logo" className="h-14 w-14 object-contain" priority />
          <div className="hidden sm:block">
            <div className="luxury-title text-lg text-gold-300">Reserve D&amp;J</div>
            <div className="text-[10px] uppercase tracking-[.28em] text-white/55">Transportation</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm text-white/75 transition hover:text-gold-300">
              {label}
            </Link>
          ))}
          <a href="tel:+13107309030" className="rounded-full border border-gold-400/70 px-5 py-2.5 text-sm text-gold-300 transition hover:bg-gold-500 hover:text-black">
            Call Now
          </a>
        </nav>

        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="rounded-lg border border-white/15 px-3 py-2 md:hidden">
          <span className="text-xl">☰</span>
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-black px-5 py-5 md:hidden">
          <div className="grid gap-1">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-white/80 hover:bg-white/5 hover:text-gold-300">
                {label}
              </Link>
            ))}
            <a href="tel:+13107309030" className="mt-3 rounded-lg bg-gold-500 px-4 py-3 text-center font-semibold text-black">
              Call (310) 730-9030
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
