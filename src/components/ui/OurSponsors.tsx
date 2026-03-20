import { sponsorLogos } from '@/constants';

export default function OurSponsors() {
  return (
    <div className="w-full py-6 md:py-10">

      {/* Heading */}
      <h2 className="sponsor-text text-[clamp(1.5rem,4vw,3.5rem)] font-extrabold tracking-tight text-center mb-6 md:mb-10">
        Our Sponsors
      </h2>

      {/* 🎯 Rounded Fade Box */}
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">

        {/* 🌫️ Left Fade */}
        <div className="absolute left-0 top-0 h-full w-6 sm:w-8 md:w-10 bg-gradient-to-r from-black/70 via-black/20 to-transparent z-10 pointer-events-none" />

        {/* 🌫️ Right Fade */}
        <div className="absolute right-0 top-0 h-full w-6 sm:w-8 md:w-10 bg-gradient-to-l from-black/70 via-black/20 to-transparent z-10 pointer-events-none" />

        {/* 🎬 Marquee Row */}
        <div className="flex items-center w-max gap-8 sm:gap-12 md:gap-16 marquee py-4">

          {[...sponsorLogos, ...sponsorLogos].map((logo, i) => (
            <div
              key={i}
              className="
                flex items-center justify-center
                h-12 w-24
                sm:h-16 sm:w-32
                md:h-20 md:w-40
              "
            >
              <img
                src={logo.src}
                alt={logo.name}
                className="
                  object-contain opacity-70 hover:opacity-100
                  transition duration-300
                  h-10 sm:h-14 md:h-16
                "
              />
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}