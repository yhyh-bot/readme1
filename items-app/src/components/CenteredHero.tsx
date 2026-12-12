import React from "react";

// Centered hero section for a luxury fragrance shop
export const CenteredHero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-slate-50">

      {/* Background Glow: blurred purple shape behind the content */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-indigo-100/50 blur-[120px] rounded-full -z-10"></div>

      <div className="text-center max-w-3xl mx-auto px-4">

        {/* Label: small pill above the heading */}
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest uppercase text-indigo-600 bg-indigo-50 rounded-full">
          Luxury Fragrances
        </span>

        {/* Main Heading: the second part has a purple-to-blue gradient */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1]">
          Discover Your
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
            {" "}Signature Scent
          </span>
        </h1>

        {/* Description */}
        <p className="text-xl mb-10 text-slate-500 max-w-2xl mx-auto">
          Explore our exclusive collection of luxury fragrances.
          Find a scent that expresses your personality and leaves
          a lasting impression.
        </p>

        {/* Buttons: stacked on mobile, side by side on larger screens */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          {/* Main button (filled) */}
          <button className="w-full sm:w-auto px-10 py-4 text-lg bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors">
            Shop Collection
          </button>

          {/* Secondary button (text only) */}
          <button className="px-8 py-3 font-bold text-slate-600 hover:text-indigo-600 transition-colors">
            Discover More
          </button>

        </div>

        {/* Trust Section: brand names shown faded and in grey */}
        <div className="mt-16 pt-16 border-t border-slate-200">

          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
            Discover Luxury Fragrance Brands
          </p>

          <div className="flex flex-wrap justify-center gap-8 md:gap-16">

            <span className="opacity-50 grayscale font-bold text-xl">
              CHANEL
            </span>

            <span className="opacity-50 grayscale font-bold text-xl">
              DIOR
            </span>

            <span className="opacity-50 grayscale font-bold text-xl">
              TOM FORD
            </span>

          </div>
        </div>

      </div>
    </section>
  );
};