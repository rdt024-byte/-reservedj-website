export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="border-b border-white/10 bg-[radial-gradient(circle_at_80%_10%,rgba(200,166,75,.16),transparent_24rem)] px-5 pb-16 pt-36">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[.35em] text-gold-300">{eyebrow}</p>
        <h1 className="luxury-title mt-4 max-w-4xl text-5xl leading-tight md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">{text}</p>
      </div>
    </section>
  );
}
