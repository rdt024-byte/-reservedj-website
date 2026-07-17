import PageHero from "@/components/PageHero";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Transportation assistance, 24/7." text="Call, email or submit a quote request. We serve Los Angeles and selected surrounding areas." />
      <section className="px-5 py-20"><div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        <div className="glass rounded-2xl p-8"><p className="text-xs uppercase tracking-[.28em] text-gold-300">Call</p><a href="tel:+13107309030" className="luxury-title mt-4 block text-3xl">(310) 730-9030</a><p className="mt-3 text-white/55">Available 24 hours a day, seven days a week.</p></div>
        <div className="glass rounded-2xl p-8"><p className="text-xs uppercase tracking-[.28em] text-gold-300">Email</p><a href="mailto:rdt024@gmail.com" className="luxury-title mt-4 block break-all text-3xl">rdt024@gmail.com</a><p className="mt-3 text-white/55">Porter Ranch, California 91326</p></div>
        <div className="glass rounded-2xl p-8 md:col-span-2"><p className="text-xs uppercase tracking-[.28em] text-gold-300">Primary Service Areas</p><p className="luxury-title mt-4 text-3xl">Los Angeles · Beverly Hills · Santa Monica · Malibu · Pasadena · Orange County</p><p className="mt-5 text-sm leading-6 text-white/50">Airport service is offered for LAX, Hollywood Burbank Airport and Van Nuys Airport. We do not serve John Wayne, Long Beach or Ontario airports.</p></div>
      </div></section>
    </>
  );
}
