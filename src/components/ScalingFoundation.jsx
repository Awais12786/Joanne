import { useState, useRef, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';

export default function ScalingFoundation() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-[#ede4f7]">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <ScrollReveal direction="left" distance={40}>
          <div className="relative">
            <img alt="Joanne Bate - Energy Consultant" className="w-full aspect-[4/5] object-cover rounded-lg editorial-shadow" src="/joanne-consulting.png" />
          </div>
        </ScrollReveal>
        <div>
          <ScrollReveal delay={0.15}>
            <h3 className="text-3xl md:text-5xl font-oswald text-[#52267F] leading-tight mb-8 relative z-10">
              At Your Energy Consultant, we make business energy simple — saving you time and
              <span ref={sectionRef} className="relative inline-block z-0 ml-2 mr-2">
                money
                <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] md:w-[115%] h-[140%] md:h-[150%] text-[#9b6dc7] pointer-events-none -z-10" viewBox="0 0 100 50" preserveAspectRatio="none">
                  <ellipse
                    cx="50"
                    cy="25"
                    rx="48"
                    ry="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    pathLength="100"
                    className="opacity-90"
                    style={{
                      strokeDasharray: 100,
                      strokeDashoffset: isVisible ? 0 : 100,
                      transition: 'stroke-dashoffset 1.5s ease-in-out',
                    }}
                  />
                </svg>
              </span>
              effortlessly.
            </h3>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col gap-6 mt-8 md:mt-12">
              <div className="flex items-center gap-4 text-[#52267F] font-bold text-lg md:text-xl uppercase tracking-widest font-oswald">
                <span className="material-symbols-outlined text-[#9b6dc7]">verified</span>
                Independent & Transparent Advice
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
                <a href="#contact" className="bg-[#52267F] text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 hover:bg-[#401d63] transition-all flex items-center gap-2">
                  Compare Rates
                  <span className="material-symbols-outlined">arrow_outward</span>
                </a>
                <div className="flex flex-row items-center gap-2 text-[#52267F] font-script text-xl md:text-2xl">
                  <span>United Kingdom</span>
                  <span className="material-symbols-outlined">location_on</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
