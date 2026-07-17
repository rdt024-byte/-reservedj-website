import PageHero from "@/components/PageHero";
import Link from "next/link";

const services = [
  ["Airport Transportation", "LAX, Hollywood Burbank Airport and Van Nuys Airport. Flight information can be included with your reservation. Meet & Greet is available for $95."],
  ["Private Events", "Weddings, birthdays, concerts, sporting events and celebrations with a professional chauffeur and a luxury vehicle."],
  ["Dinner Transportation", "Date nights, anniversaries, restaurant transportation and evenings out without the stress of parking or driving."],
  ["Corporate Transportation", "Punctual, discreet executive service for meetings, hotels, conferences and client transportation."],
  ["Hourly Chauffeur Service", "Keep a professional vehicle and chauffeur available for an itinerary with multiple destinations. Extra stops are $20 each."]
];

export const metadata = { title: "Transportation Services" };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Tailored transportation, day or night." text="Available 24/7 throughout Los Angeles, Beverly Hills, Santa Monica, Malibu, Pasadena and Orange County." />
      <section className="px-5 py-20"><div className="mx-auto max-w-5xl">
        <div className="grid gap-5">{services.map(([title,text],i)=><div key={title} className="glass rounded-2xl p-7 md:flex md:gap-8"><div className="text-gold-300">0{i+1}</div><div><h2 className="luxury-title mt-3 text-3xl md:mt-0">{title}</h2><p className="mt-3 leading-7 text-white/60">{text}</p></div></div>)}</div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row"><Link href="/quote" className="rounded-xl bg-gold-500 px-6 py-4 text-center font-bold text-black">Request a Quote</Link><Link href="/booking" className="rounded-xl border border-white/20 px-6 py-4 text-center font-bold">Book Now</Link></div>
      </div></section>
    </>
  );
}
