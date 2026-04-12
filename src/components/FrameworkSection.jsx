import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const marqueeItems = [
  "TRAJETÓRIA PROFISSIONAL",
  "TRAJETÓRIA PROFISSIONAL",
  "TRAJETÓRIA PROFISSIONAL",
  "TRAJETÓRIA PROFISSIONAL",
  "TRAJETÓRIA PROFISSIONAL",
  "TRAJETÓRIA PROFISSIONAL",
  "TRAJETÓRIA PROFISSIONAL",
  "TRAJETÓRIA PROFISSIONAL"
];

export default function FrameworkSection() {
  return (
    // Yahan pt-8 md:pt-12 kar diya gaya hai top padding kam karne k liye
    <section id="experience" className="pt-8 md:pt-12 pb-16 md:pb-32 bg-surface">
      
      <div className="py-4 mb-12 md:mb-20 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap font-oswald text-2xl md:text-4xl uppercase text-primary items-center w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-8">{item}</span>
              <span className="text-xl md:text-3xl opacity-50">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-16 md:gap-24 lg:gap-32 relative">

          {/* Card 1 - Smart Fit */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Smart Fit" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/beatriz-portrait.png" />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">01</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Ago 2025 - Presente</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">Smart Fit</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Consultor de Vendas</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">Foco em vendas, relacionamento com cliente, NPS, agenda de eventos e suporte administrativo estratégico.</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2 - Jazz Side */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Jazz Side" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/beatriz-bio.png" />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">02</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Abr 2025 - Ago 2025</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">Jazz Side</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Analista de Marketing</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">Atuação no projeto Acelera Jazz Side Abril 2025, focada em resultados e crescimento de marca.</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3 - Thoughtworks */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Thoughtworks" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://media.licdn.com/dms/image/v2/D4D10AQHS7U4GRInGZQ/image-shrink_1280/image-shrink_1280/0/1729228806344?e=1776589200&v=beta&t=kIJFWuD4qnzKB-_o7jyUhZkkXuDye_h3yj8KDl9M40g" />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">03</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Out 2023 - Dez 2024</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">Thoughtworks</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Field Intern Marketing Americas</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">Eventos globais Latam/Norte América, espaço Inovabra, gestão de orçamentos e liderança em ambientes multiculturais.</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 4 - Neoway */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Neoway" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://media.licdn.com/dms/image/v2/C4D22AQFup5-vwwOzGQ/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1670612377783?e=1777507200&v=beta&t=KJOU4gGCiQeUOD8OOugObffy5vhbPlSkVOHW6w-XAqY" />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">04</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Jul 2022 - Jul 2023</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">Neoway</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Estagiária de Marketing de Eventos</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">Responsável por eventos internos e externos, gestão de budget e leads via Trello, Jira e Salesforce.</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 5 - Iguatemi S.A. */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Iguatemi S.A." className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/beatriz-corporate.png" />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">05</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Out 2021 - Jul 2022</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">Iguatemi S.A.</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Jovem Aprendiz de Marketing</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">Suporte em eventos B2C, gestão de fornecedores, CRM e campanhas de E-mail marketing.</p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}