import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const marqueeItems = [
  "Business Electricity",
  "Business Gas",
  "Energy Consultancy",
  "Auto-Switching",
  "Business Electricity",
  "Business Gas",
  "Energy Consultancy",
  "Auto-Switching"
];

export default function StuckSection() {
  return (
    <section id="why-us" className="pt-8 md:pt-12 pb-16 md:pb-32 bg-[#52267F] overflow-hidden text-surface">
      <div className="overflow-hidden mb-10 md:mb-16 py-2">
        
        <motion.div
          className="flex whitespace-nowrap font-oswald italic text-2xl md:text-4xl uppercase tracking-tighter text-[#c9a6e8] items-center w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-6 md:px-10">{item}</span>
              <span className="text-xl md:text-2xl">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <ScrollReveal>
            <h3 className="text-4xl md:text-6xl font-oswald leading-[1.1] mb-8 uppercase">
              WHY CHOOSE YOUR ENERGY CONSULTANT?
            </h3>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <ul className="space-y-6 mb-12">
              <li className="flex items-start gap-4">
                <span className="text-[#c9a6e8] text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">Independent and transparent advice — no ties to any single supplier.</p>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-[#c9a6e8] text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">Personal service with a single point of contact — your dedicated consultant, Joanne Bate.</p>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-[#c9a6e8] text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">No hidden fees — we do the hard work, so you don't have to.</p>
              </li>
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <a href="#contact" className="inline-block bg-white text-[#52267F] px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform uppercase">
              Start Saving Today
            </a>
          </ScrollReveal>
        </div>
        <ScrollReveal direction="right" distance={40}>
          <div className="relative flex justify-center mt-10 md:mt-0">
            <img alt="Energy consultancy meeting" className="w-full max-w-md aspect-square object-cover rounded-xl shadow-2xl" src="https://images.unsplash.com/photo-1560472355-536de3962603?w=800&q=80" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}