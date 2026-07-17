import Image from "next/image";
import Link from "next/link";

const services = [
  ["Airport Transportation", "Professional pickups and drop-offs for LAX, Hollywood Burbank Airport and Van Nuys Airport."],
  ["Private Events", "Elegant transportation for weddings, celebrations, concerts, sporting events and special occasions."],
  ["Dinner & Night Out", "Enjoy the evening while a professional chauffeur handles every mile."],
  ["Corporate Travel", "Discreet, punctual executive transportation for meetings, hotels and business travel."]
];

const fleet = [
  ["/images/fleet-escalade.jpeg", "Cadillac Escalade", "Luxury SUV"],
  ["/images/fleet-suburban.png", "Chevrolet Suburban High Country", "Premium full-size SUV"],
  ["/images/fleet-sclass.jpeg", "Mercedes-Benz S-Class", "Executive luxury sedan"],
  ["/images/fleet-sprinter.jpeg", "Mercedes Sprinter Executive Van", "Luxury group transportation"]
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-[92vh] overflow-hidden pt-20">
        <Image src="/images/fleet-escalade.jpeg" alt="Luxury black Cadillac Escalade" fill priority className="object-cover object-center" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto flex min-h-[calc(92vh-5rem)] max-w-7xl items-center px-5 py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[.38em] text-gold-300">Available 24/7</p>
            <h1 className="luxury-title mt-5 text-5xl leading-[1.05] md:text-8xl">
              Luxury Transportation. <span className="gold-text">Professional Service.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
              Airport transfers, private events, dinner transportation and executive chauffeur service throughout Los Angeles and surrounding areas.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/quote" className="rounded-xl bg-gold-500 px-7 py-4 text-center font-bold text-black hover:bg-gold-300">Request a Quote</Link>
              <Link href="/booking" className="rounded-xl border border-white/25 bg-black/25 px-7 py-4 text-center font-semibold hover:border-gold-300 hover:text-gold-300">Book Now</Link>
              <a href="tel:+13107309030" className="rounded-xl px-7 py-4 text-center font-semibold text-white/80 hover:text-gold-300">Call (310) 730-9030</a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[.34em] text-gold-300">Our Services</p>
            <h2 className="luxury-title mt-4 text-4xl md:text-6xl">Every ride, handled with care.</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {services.map(([title, text], i) => (
              <div key={title} className="glass rounded-2xl p-7">
                <div className="text-sm text-gold-300">0{i + 1}</div>
                <h3 className="luxury-title mt-4 text-2xl">{title}</h3>
                <p className="mt-3 leading-7 text-white/55">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-black px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="text-xs uppercase tracking-[.34em] text-gold-300">Our Fleet</p><h2 className="luxury-title mt-4 text-4xl md:text-6xl">Choose your level of luxury.</h2></div>
            <Link href="/fleet" className="text-sm text-gold-300">Explore the full fleet →</Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {fleet.map(([src, title, type]) => (
              <article key={title} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c]">
                <div className="relative aspect-[16/10] overflow-hidden"><Image src={src} fill alt={title} className="object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="p-6"><p className="text-xs uppercase tracking-[.25em] text-gold-300">{type}</p><h3 className="luxury-title mt-2 text-2xl">{title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[.34em] text-gold-300">Why Reserve D&amp;J</p>
            <h2 className="luxury-title mt-4 text-4xl md:text-6xl">Dependable from reservation to arrival.</h2>
          </div>
          <div className="grid gap-3 text-white/65 sm:grid-cols-2">
            {["24/7 availability","Professional chauffeurs","Luxury, clean vehicles","Flight tracking","Bookings months in advance","Transparent add-on fees","Serving Greater Los Angeles","Full payment confirms booking"].map(x => <div key={x} className="rounded-xl border border-white/10 p-4">✓ {x}</div>)}
          </div>
        </div>
      </section>

      <section className="bg-gold-500 px-5 py-16 text-black">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[.3em]">Ready when you are</p><h2 className="luxury-title mt-2 text-4xl md:text-5xl">Reserve your next ride.</h2></div>
          <div className="flex gap-3"><Link href="/quote" className="rounded-xl bg-black px-6 py-4 font-bold text-white">Get a Quote</Link><Link href="/booking" className="rounded-xl border border-black/35 px-6 py-4 font-bold">Book Now</Link></div>
        </div>
      </section>
    </>
  );
}
