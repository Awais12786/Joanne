import ScrollReveal from './ScrollReveal';

export default function StrategySellsHero() {
  return (
    <section className="py-16 md:py-32 bg-[#3a1260] text-surface text-center">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <p className="font-script text-2xl md:text-3xl lg:text-4xl text-[#c9a6e8] mb-4">Smarter, Greener, More Affordable</p>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <h2 className="text-5xl md:text-7xl lg:text-9xl font-oswald tracking-tighter mb-12 uppercase leading-none">ENERGY <span className="text-[#c9a6e8] italic">SOLUTIONS</span></h2>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <a href="#services" className="inline-block bg-white text-[#52267F] px-10 md:px-12 py-4 md:py-5 rounded-full text-lg md:text-xl font-bold hover:scale-105 transition-transform editorial-shadow">
            VIEW OUR SERVICES
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
