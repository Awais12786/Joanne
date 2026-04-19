export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-xl border-b border-surface/20">
      <div className="flex justify-between items-center px-4 md:px-8 py-4 md:py-6 w-full max-w-screen-2xl mx-auto">
        <a href="#hero" className="mb-0 transition-opacity hover:opacity-80">
          <img 
            src="https://www.yourenergyconsultant.co.uk/optimize-image?image=https%3A%2F%2Fs3.eu-west-2.amazonaws.com%2Fswiftbuilder%2Fsites%2F1064%2Fsd_682dd52ec5b4b.png%3Fts%3D2025-05-21%252013%253A29%253A18&height=70" 
            alt="Your Energy Consultant Logo" 
            className="h-10 md:h-12 w-auto object-contain"
          />
        </a>
        <div className="hidden md:flex gap-12">
          <a href="#services" className="text-sm font-bold uppercase tracking-widest text-[#52267F]/70 hover:text-[#52267F] transition-colors">Services</a>
          <a href="#why-us" className="text-sm font-bold uppercase tracking-widest text-[#52267F]/70 hover:text-[#52267F] transition-colors">Why Us</a>
          <a href="#about" className="text-sm font-bold uppercase tracking-widest text-[#52267F]/70 hover:text-[#52267F] transition-colors">About</a>
          <a href="#contact" className="text-sm font-bold uppercase tracking-widest text-[#52267F]/70 hover:text-[#52267F] transition-colors">Contact</a>
        </div>
        <a href="#contact" className="bg-[#52267F] text-white px-5 md:px-8 py-2 md:py-3 rounded-full text-[10px] md:text-sm font-bold hover:bg-[#401d63] transition-colors uppercase whitespace-nowrap">Get a Quote</a>
      </div>
    </nav>
  );
}
