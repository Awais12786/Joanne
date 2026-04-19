import React from 'react';

const partners = [
  "British Gas",
  "EDF Energy",
  "E.ON",
  "Scottish Power",
  "Octopus Energy",
  "SSE",
  "Opus Energy"
];

export default function LogoTicker() {
  return (
    <section className="py-6 md:py-8 bg-[#f7f3fc] overflow-hidden relative w-full">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .mobile-marquee {
            display: flex;
            width: max-content;
            animation: marquee 25s linear infinite;
          }
          @media (min-width: 768px) {
            .mobile-marquee {
              animation: none !important;
              transform: none !important;
              display: none !important; 
            }
          }
          .smoke-edges {
            -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
            mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          }
        `}
      </style>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-0">
        <p className="text-center text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#52267F]/40 mb-4">Trusted Supplier Network</p>
        <div className="flex overflow-hidden relative w-full smoke-edges py-2 md:justify-center">
          
          {/* === MOBILE VIEW: Marquee === */}
          <div className="flex items-center md:hidden mobile-marquee">
            <div className="flex gap-x-12 items-center px-6 flex-shrink-0">
              {partners.map((name, index) => (
                <span
                  key={'mobile-original-' + index}
                  className="text-[#52267F]/40 font-oswald text-lg uppercase tracking-wider whitespace-nowrap flex-shrink-0"
                >
                  {name}
                </span>
              ))}
            </div>
            <div className="flex gap-x-12 items-center px-6 flex-shrink-0">
              {partners.map((name, index) => (
                <span
                  key={'mobile-dup-' + index}
                  className="text-[#52267F]/40 font-oswald text-lg uppercase tracking-wider whitespace-nowrap flex-shrink-0"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* === DESKTOP VIEW === */}
          <div className="hidden md:flex flex-nowrap items-center md:justify-center md:gap-x-12 px-8 w-max">
            {partners.map((name, index) => (
              <span
                key={'desktop-' + index}
                className="text-[#52267F]/40 font-oswald text-xl uppercase tracking-wider whitespace-nowrap hover:text-[#52267F] transition-colors duration-300 cursor-default"
              >
                {name}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}