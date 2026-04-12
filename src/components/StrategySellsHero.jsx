import ScrollReveal from './ScrollReveal';

export default function StrategySellsHero() {
  return (
    <section className="py-16 md:py-32 bg-primary-container text-surface text-center">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <p className="font-script text-2xl md:text-3xl lg:text-4xl text-accent-pink mb-4">Tudo começa com a estratégia certa</p>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <h2 className="text-5xl md:text-7xl lg:text-9xl font-oswald tracking-tighter mb-12 uppercase leading-none">MARKETING & <span className="text-secondary-container italic">VENDAS</span></h2>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <a href="#contact" className="inline-block bg-secondary text-white px-10 md:px-12 py-4 md:py-5 rounded-full text-lg md:text-xl font-bold hover:scale-105 transition-transform editorial-shadow">
            VER PROJETOS
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
