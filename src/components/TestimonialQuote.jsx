import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const testimonials = [
  {
    quote: "JOANNE HELPED ME SET UP MY ENERGY, BROADBAND, AND BOILER COVER IN ONE PLACE — AND I GOT £100 CASHBACK!",
    name: "New Homeowner, UK",
  },
  {
    quote: "THE SAVINGS DON'T STOP AT THE SWITCH... THEY CONTINUE EVERY MONTH THROUGH CASHBACK ON NORMAL SPENDING.",
    name: "Joanne Bate",
  },
  {
    quote: "SHE OPTIMISED MY ENTIRE SETUP, SAVING ME AROUND £100 PER MONTH WITH £150 CASHBACK. ABSOLUTELY BRILLIANT.",
    name: "Existing Homeowner, UK",
  },
];

export default function TestimonialQuote() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-16 md:py-32 bg-[#ede4f7] text-[#52267F] text-center overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <ScrollReveal>
          <div className="flex justify-center gap-1 text-[#9b6dc7] mb-8">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="min-h-[140px] md:min-h-[200px] flex items-center justify-center relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="relative"
              >
                <span className="material-symbols-outlined text-[#9b6dc7] text-5xl md:text-8xl opacity-10 absolute -top-8 md:-top-12 -left-4 md:-left-16 -z-0">format_quote</span>
                <h3 className="text-2xl md:text-4xl lg:text-5xl font-oswald text-[#52267F] leading-tight uppercase relative z-10 italic">
                  "{current.quote}"
                </h3>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12 md:mt-16">
            <div className="flex items-center gap-6">
              <div
                onClick={handlePrev}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#52267F] flex items-center justify-center cursor-pointer hover:bg-[#52267F] hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-inherit">arrow_back</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={currentIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="font-script text-2xl md:text-3xl text-[#52267F] min-w-[120px]"
                >
                  {current.name}
                </motion.p>
              </AnimatePresence>

              <div
                onClick={handleNext}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#52267F] flex items-center justify-center cursor-pointer hover:bg-[#52267F] hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-inherit">arrow_forward</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
