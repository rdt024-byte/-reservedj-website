import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <h2 className="luxury-title text-2xl text-gold-300">Reserve D&amp;J Transportation</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/55">
            Luxury Transportation. Professional Service. Available 24 hours a day, seven days a week.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[.22em] text-gold-300">Contact</h3>
          <div className="mt-4 grid gap-2 text-sm text-white/65">
            <a href="tel:+13107309030">(310) 730-9030</a>
            <a href="mailto:rdt024@gmail.com">rdt024@gmail.com</a>
            <span>Porter Ranch, CA 91326</span>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[.22em] text-gold-300">Quick Links</h3>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/65">
            <Link href="/quote">Request a Quote</Link>
            <Link href="/booking">Book Now</Link>
            <Link href="/fleet">Fleet</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Reserve D&amp;J Transportation. All rights reserved.
      </div>
    </footer>
  );
}
