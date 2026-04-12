import { motion } from 'framer-motion';

const videos = [
  "https://myportfoliobybeatrizcavalcante.my.canva.site/videos/3c59e2a635942a8dffa181407a16fb9c.mp4",
  "https://myportfoliobybeatrizcavalcante.my.canva.site/videos/3dfa6882d90b83fdc52e4b6de062fb1d.mp4",
  "https://myportfoliobybeatrizcavalcante.my.canva.site/videos/26f8b0ef8b749735884216cf9800e78e.mp4",
  "https://myportfoliobybeatrizcavalcante.my.canva.site/videos/6a5488037b5b21eae6a68a2f73d8165c.mp4",
  "https://myportfoliobybeatrizcavalcante.my.canva.site/videos/6a9a70a6f6d45ca401d2f5e2e55d59c6.mp4",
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

export default function ContentVideosSection() {
  return (
    <section className="py-16 md:py-28 bg-primary relative overflow-hidden">
      {/* Subtle decorative background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-pink/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary-container/10 rounded-full blur-[100px]" />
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
          <p className="font-script text-3xl md:text-4xl mb-4 text-accent-pink">
            Conteúdo
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-oswald text-surface tracking-tighter leading-[1.05] uppercase mb-6">
            IGUATEMI 365
          </h2>
          <p className="text-surface/70 text-base md:text-lg max-w-lg leading-relaxed">
            Divulgação de novos produtos e marcas{' '}
            <span className="text-accent-pink">•</span> 2022
          </p>
        </motion.div>

        {/* Staggered Video Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {videos.map((url, index) => {
            // Alternate items get pushed down for the staggered effect
            const isStaggered = index % 2 !== 0;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group cursor-pointer ${
                  isStaggered ? 'lg:translate-y-16' : ''
                } ${
                  // Last item spans remaining space on desktop for asymmetry
                  index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative overflow-hidden rounded-3xl shadow-2xl bg-primary-container/30">
                  {/* Hover overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />

                  <video
                    src={url}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full aspect-[9/16] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Video index badge */}
                <div className="mt-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-xs font-oswald text-primary font-bold">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="h-px flex-1 bg-surface/10" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
