import ScrollReveal from './ScrollReveal';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-32 bg-surface">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <ScrollReveal direction="left" distance={40}>
          <div className="relative">
            <img alt="Your Energy Consultant - Services" className="w-full h-auto object-cover rounded-2xl shadow-xl" src="https://media.licdn.com/dms/image/v2/D4E22AQFx17c_2IPTEA/feedshare-shrink_800/B4EZ1tglGBIwAc-/0/1775658750658?e=1778112000&v=beta&t=fb3foTlLep84C7GhmDNW8LMuBsId8JhRSAWhJ1a99U8" />
          </div>
        </ScrollReveal>
        <div>
          <ScrollReveal>
            <h2 className="text-5xl md:text-8xl font-oswald text-[#52267F] mb-12 md:mb-16 tracking-tighter uppercase text-center lg:text-left">OUR SERVICES</h2>
          </ScrollReveal>
          <div className="space-y-0">
            <ScrollReveal delay={0.1}>
              <a href="#contact" className="block w-full group py-6 md:py-10 border-t border-[#52267F]/10 flex justify-between items-center cursor-pointer">
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-[#52267F] group-hover:text-[#9b6dc7] transition-colors uppercase leading-tight">BUSINESS ELECTRICITY</h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">Compare rates from a range of UK suppliers to find competitive contracts tailored to your needs.</p>
                </div>
                <span className="material-symbols-outlined text-[#9b6dc7] text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">arrow_forward</span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <a href="#contact" className="block w-full group py-6 md:py-10 border-t border-[#52267F]/10 flex justify-between items-center cursor-pointer">
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-[#52267F] group-hover:text-[#9b6dc7] transition-colors uppercase leading-tight">BUSINESS GAS</h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">Fixed-rate to flexible options — no jargon, just the best deal for your business.</p>
                </div>
                <span className="material-symbols-outlined text-[#9b6dc7] text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">arrow_forward</span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <a href="#contact" className="block w-full group py-6 md:py-10 border-t border-[#52267F]/10 flex justify-between items-center cursor-pointer">
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-[#52267F] group-hover:text-[#9b6dc7] transition-colors uppercase leading-tight">ENERGY CONSULTANCY</h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">Independent advice to understand your bills, reduce waste, and improve energy efficiency.</p>
                </div>
                <span className="material-symbols-outlined text-[#9b6dc7] text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">arrow_forward</span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <a href="#contact" className="block w-full group py-6 md:py-10 border-t border-[#52267F]/10 flex justify-between items-center cursor-pointer">
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-[#52267F] group-hover:text-[#9b6dc7] transition-colors uppercase leading-tight">AUTOMATIC SWITCHING</h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">Never miss a renewal — stay on the best rate automatically without lifting a finger.</p>
                </div>
                <span className="material-symbols-outlined text-[#9b6dc7] text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">arrow_forward</span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <a href="#contact" className="block w-full group py-6 md:py-10 border-t border-b border-[#52267F]/10 flex justify-between items-center cursor-pointer">
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-[#52267F] group-hover:text-[#9b6dc7] transition-colors uppercase leading-tight">GREEN ENERGY SOLUTIONS</h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">Commercial Solar Installations, EV Charging, and Renewable Tariffs for a sustainable future.</p>
                </div>
                <span className="material-symbols-outlined text-[#9b6dc7] text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">arrow_forward</span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
