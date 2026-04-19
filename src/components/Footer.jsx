import ScrollReveal from './ScrollReveal';

export default function Footer() {
  return (
    <footer className="bg-[#2a1145] pt-24 pb-12 text-white">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 px-8 w-full max-w-screen-2xl mx-auto mb-20">
        <ScrollReveal>
          <div>
            <img 
              src="https://www.yourenergyconsultant.co.uk/optimize-image?image=https%3A%2F%2Fs3.eu-west-2.amazonaws.com%2Fswiftbuilder%2Fsites%2F1064%2Fsd_682dd52ec5b4b.png%3Fts%3D2025-05-21%252013%253A29%253A18&height=70" 
              alt="Your Energy Consultant Logo" 
              className="h-12 md:h-16 w-auto object-contain mb-6 invert brightness-0"
            />
            <p className="text-white/60 mb-8 max-w-xs">Helping UK businesses take control of their energy costs. Independent, transparent, and personal.</p>
            <div className="flex gap-4 mb-8">
              <a href="mailto:joanne@yourenergyconsultant.co.uk" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#52267F] hover:border-[#52267F] transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">alternate_email</span>
              </a>
              <a href="tel:07975931726" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#52267F] hover:border-[#52267F] transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">call</span>
              </a>
              <a href="https://www.linkedin.com/in/joanne-bate" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#52267F] hover:border-[#52267F] transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
            </div>
            <a href="#contact" className="inline-block text-center bg-[#52267F] text-white px-8 py-3 rounded-full font-bold w-full hover:bg-[#401d63] transition-colors">GET A QUOTE</a>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div>
            <h5 className="font-headline font-bold uppercase tracking-widest text-[#c9a6e8] mb-8">Explore</h5>
            <ul className="space-y-4">
              <li><a href="#hero" className="text-white/80 hover:text-white transition-colors cursor-pointer block">Home</a></li>
              <li><a href="#services" className="text-white/80 hover:text-white transition-colors cursor-pointer block">Services</a></li>
              <li><a href="#why-us" className="text-white/80 hover:text-white transition-colors cursor-pointer block">Why Choose Us</a></li>
              <li><a href="#about" className="text-white/80 hover:text-white transition-colors cursor-pointer block">About Joanne</a></li>
              <li><a href="#contact" className="text-white/80 hover:text-white transition-colors cursor-pointer block">Contact</a></li>
            </ul>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div>
            <h5 className="font-headline font-bold uppercase tracking-widest text-[#c9a6e8] mb-8">Services</h5>
            <ul className="space-y-4">
              <li><span className="text-white/80 cursor-default">Business Electricity</span></li>
              <li><span className="text-white/80 cursor-default">Business Gas</span></li>
              <li><span className="text-white/80 cursor-default">Energy Consultancy</span></li>
              <li><span className="text-white/80 cursor-default">Automatic Switching</span></li>
              <li><span className="text-white/80 cursor-default">Green Energy Solutions</span></li>
            </ul>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <div>
            <h5 className="font-headline font-bold uppercase tracking-widest text-[#c9a6e8] mb-8">Contact</h5>
            <ul className="space-y-4">
              <li><a href="tel:07975931726" className="text-white/80 hover:text-white transition-colors">07975 931 726</a></li>
              <li><a href="mailto:joanne@yourenergyconsultant.co.uk" className="text-white/80 hover:text-white transition-colors break-all">joanne@yourenergyconsultant.co.uk</a></li>
              <li><a href="https://www.linkedin.com/in/joanne-bate" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">LinkedIn</a></li>
            </ul>
          </div>
        </ScrollReveal>
      </div>
      <div className="border-t border-white/10 pt-12 px-8 w-full max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="font-headline text-sm tracking-wide text-white/60 uppercase">© 2026 YOUR ENERGY CONSULTANT. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-8">
          <a className="text-sm font-bold hover:text-[#c9a6e8] transition-colors" href="#hero">BACK TO TOP</a>
        </div>
      </div>

    </footer>
  );
}
