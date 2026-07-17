import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const vehicles = [
  ["/images/fleet-escalade.jpeg", "Cadillac Escalade", "A commanding luxury SUV for airport travel, executives, families and special events."],
  ["/images/fleet-suburban.png", "Chevrolet Suburban High Country", "Generous passenger and luggage room with premium comfort for longer trips and groups."],
  ["/images/fleet-sclass.jpeg", "Mercedes-Benz S-Class", "Refined executive sedan service for business travel, dinners and VIP transportation."],
  ["/images/fleet-sprinter.jpeg", "Mercedes Sprinter Executive Van", "An upscale group option for private events, corporate teams and larger parties."]
];

export const metadata = { title: "Luxury Fleet" };

export default function Fleet() {
  return (
    <>
      <PageHero eyebrow="Our Fleet" title="A vehicle for every occasion." text="Tell us your passenger and luggage counts, and we will help confirm the right vehicle for your trip." />
      <section className="px-5 py-20"><div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2">
        {vehicles.map(([src, title, text]) => (
          <article key={title} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d]">
            <div className="relative aspect-[16/10]"><Image src={src} fill alt={title} className="object-cover" /></div>
            <div className="p-7"><h2 className="luxury-title text-3xl text-gold-300">{title}</h2><p className="mt-4 leading-7 text-white/60">{text}</p><Link href="/quote" className="mt-6 inline-block text-sm font-semibold text-gold-300">Request this vehicle →</Link></div>
          </article>
        ))}
      </div></section>
    </>
  );
}
