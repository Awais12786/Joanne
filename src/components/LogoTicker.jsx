import React from 'react';

const logos = [
  "https://cdn.prod.website-files.com/65412a7b40108e4e6159d5a3/6929b029bd38649ed87ce83a_logo.png",
  "https://images.seeklogo.com/logo-png/40/2/smart-fit-logo-png_seeklogo-404673.png",
  "https://media.glassdoor.com/sqll/5019524/jazz-side-squareLogo-1726599350918.png",
  "https://images.squarespace-cdn.com/content/v1/65f12f4d9444a00a281b1054/acd3be90-dc7e-4748-a9e6-cb1963b1b76c/Thoughtworks_logo.png",
  "https://security.neoway.com.br/api/share/a31702d8-d393-4230-8975-912049670aa8/logo.png?version=4",
  "https://companieslogo.com/img/orig/IGTI3.SA_BIG.D-607278fd.png?t=1720244492",
  "https://raichu-uploads.s3.amazonaws.com/logo_grb-servicos-financeiros_8yCKhC.png"
];

export default function LogoTicker() {
  return (
    // Padding py-10 md:py-16 se kam kar ke py-6 md:py-8 kar di gai hai
    <section className="py-6 md:py-8 bg-[#FDF9F1] overflow-hidden relative w-full">
      <style>
        {`
          /* Mobile Marquee Animation */
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .mobile-marquee {
            display: flex;
            width: max-content;
            animation: marquee 25s linear infinite;
          }
          /* Prevent wrap and animation on desktop */
          @media (min-width: 768px) {
            .mobile-marquee {
              animation: none !important;
              transform: none !important;
              display: none !important; 
            }
          }
          
          /* Smoke / Fade Effect on Edges */
          .smoke-edges {
            -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
            mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          }
        `}
      </style>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-0">
        
        <div className="flex overflow-hidden relative w-full smoke-edges py-2 md:justify-center">
          
          {/* === MOBILE VIEW: Scrolling Track === */}
          <div className="flex items-center px-4 md:hidden mobile-marquee gap-x-8">
            
            {/* FIRST SET */}
            <div className="flex gap-x-8 items-center px-4">
              {logos.map((logo, index) => (
                <img
                  key={'mobile-original-' + index}
                  src={logo}
                  alt={`Brand Logo Mobile ${index + 1}`}
                  style={{ filter: 'brightness(0) opacity(40%)' }}
                  // Mobile par fix box: w-24 (96px) aur h-8 (32px)
                  className="w-24 h-8 object-contain transition-all duration-300"
                />
              ))}
            </div>

            {/* DUPLICATE SET to fix gaps */}
            <div className="flex gap-x-8 items-center px-4">
              {logos.map((logo, index) => (
                <img
                  key={'mobile-dup-' + index}
                  src={logo}
                  alt={`Brand Logo Mobile Dup ${index + 1}`}
                  style={{ filter: 'brightness(0) opacity(40%)' }}
                  className="w-24 h-8 object-contain transition-all duration-300"
                />
              ))}
            </div>
          </div>

          {/* === DESKTOP VIEW: Static Line === */}
          <div className="hidden md:flex flex-nowrap items-center md:justify-center md:gap-x-12 px-8 w-max">
            {logos.map((logo, index) => (
              <img
                key={'desktop-' + index}
                src={logo}
                alt={`Brand Logo Desktop ${index + 1}`}
                style={{ filter: 'brightness(0) opacity(40%)' }}
                // Desktop par fix box: w-28 (112px) aur h-10 (40px)
                className="w-28 h-10 object-contain transition-all duration-300 hover:[filter:none] hover:opacity-100"
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}