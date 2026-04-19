import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const impactStats = [
  { number: "300+", label: "Households Helped" },
  { number: "£100+", label: "Avg Monthly Savings" },
  { number: "£150", label: "Cashback Delivered" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function FounderStory() {
  return (
    <section id="about" className="py-16 md:py-28 bg-[#52267F] relative overflow-hidden">
      {/* Subtle decorative background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#9b6dc7]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#c9a6e8]/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 md:mb-20"
        >
          <p className="font-script text-3xl md:text-4xl mb-4 text-[#c9a6e8]">
            Meet the Founder
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-oswald text-white tracking-tighter leading-[1.05] uppercase mb-6">
            JOANNE BATE
          </h2>
          <p className="text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
            Commercial & Residential Energy Consultant
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left - Story */}
          <ScrollReveal>
            <div className="space-y-6">
              <p className="text-white/80 text-lg md:text-xl leading-relaxed">
                Joanne Bate isn't just an energy consultant — she's a force of resilience, consistency, and genuine care. Recently, she helped <span className="text-[#c9a6e8] font-bold">over 300 households</span> save time and money on their energy bills, all while balancing the beautiful chaos of raising her 10-year-old daughter, Ezmee-Joe.
              </p>
              <p className="text-white/80 text-lg md:text-xl leading-relaxed">
                Her approach is simple but powerful: the savings don't stop at the switch. Through smart energy management and cashback strategies, her clients continue saving every single month. From helping a new homeowner set up energy, broadband, and boiler cover with <span className="text-[#c9a6e8] font-bold">£100 cashback</span>, to optimising an existing homeowner's setup to save <span className="text-[#c9a6e8] font-bold">~£100/month with £150 cashback</span> — Joanne delivers tangible, life-changing results.
              </p>
              <p className="text-white/80 text-lg md:text-xl leading-relaxed">
                Highly active in her business community through networking groups like <span className="text-[#c9a6e8] font-bold">BNI Eagle</span> and <span className="text-[#c9a6e8] font-bold">Molineux Meets</span>, Joanne is building more than a business — she's building a future for her "mini me" and the hundreds of families she serves.
              </p>
            </div>
          </ScrollReveal>

          {/* Right - Impact Stats & Image */}
          <ScrollReveal direction="right" distance={50}>
            <div className="space-y-8">
              <div className="relative w-full max-w-md mx-auto">
                <img 
                  alt="Joanne Bate with her daughter Ezmee-Joe" 
                  className="w-full aspect-[4/5] object-cover rounded-3xl shadow-2xl" 
                  src="/joanne-family.png" 
                />
              </div>
              
              {/* Impact Stats */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="grid grid-cols-3 gap-4"
              >
                {impactStats.map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/10"
                  >
                    <span className="text-2xl md:text-4xl font-oswald text-white font-bold block">{stat.number}</span>
                    <span className="text-xs md:text-sm text-white/60 uppercase tracking-wider mt-1 block">{stat.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
