import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const marqueeItems = [
  "HOW IT WORKS",
  "HOW IT WORKS",
  "HOW IT WORKS",
  "HOW IT WORKS",
  "HOW IT WORKS",
  "HOW IT WORKS",
  "HOW IT WORKS",
  "HOW IT WORKS"
];

export default function FrameworkSection() {
  return (
    <section id="process" className="pt-8 md:pt-12 pb-16 md:pb-32 bg-surface">
      
      <div className="py-4 mb-12 md:mb-20 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap font-oswald text-2xl md:text-4xl uppercase text-[#52267F] items-center w-max"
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

          {/* Step 1 - Tell Us About Your Business */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Tell us about your business" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://media.licdn.com/dms/image/v2/D4E10AQHlX5YQPvWZqQ/image-shrink_800/B4EZz7WH7XJoAg-/0/1773743407083?e=1777233600&v=beta&t=vYQRjtgqWQSxrt-kHXqujFXOY9mGwFKeX1fYzdYLDos" />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-[#c9a6e8] rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-[#52267F] text-2xl md:text-3xl">01</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-[#9b6dc7] font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Step One</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-[#52267F] mb-6 leading-tight uppercase">Get in Touch</h3>
                <p className="text-[#52267F] font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Share Your Details</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">Tell us about your business, your current energy setup, and your goals. We'll take it from there — no jargon, no pressure.</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Step 2 - We Compare & Negotiate */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="We compare and negotiate" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80" />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-[#c9a6e8] rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-[#52267F] text-2xl md:text-3xl">02</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-[#9b6dc7] font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Step Two</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-[#52267F] mb-6 leading-tight uppercase">We Compare</h3>
                <p className="text-[#52267F] font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Market Analysis</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">We search across a wide range of trusted UK suppliers to find the most competitive rates for your business electricity and gas.</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Step 3 - Review Your Options */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Review your options" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=800&q=80" />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-[#c9a6e8] rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-[#52267F] text-2xl md:text-3xl">03</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-[#9b6dc7] font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Step Three</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-[#52267F] mb-6 leading-tight uppercase">You Choose</h3>
                <p className="text-[#52267F] font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Transparent Recommendations</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">We present clear, jargon-free options so you can make an informed decision. No hidden fees, no surprises — just honest advice.</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Step 4 - We Handle Everything */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="We handle everything" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80" />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-[#c9a6e8] rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-[#52267F] text-2xl md:text-3xl">04</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-[#9b6dc7] font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Step Four</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-[#52267F] mb-6 leading-tight uppercase">We Switch</h3>
                <p className="text-[#52267F] font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Seamless Transition</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">Sit back and relax. We manage the entire switching process and continue monitoring your contract to ensure you're always on the best deal.</p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}