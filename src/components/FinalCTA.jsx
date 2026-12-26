import { ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FinalCTA({ onExplore }) {
  const { setIsCartOpen } = useCart();

  return (
    <footer className="relative overflow-hidden bg-[#B45E26] text-white">
      {/* Full-Bleed Vibrant Espresso Pour CTA with generous top & bottom breathing room */}
      <div className="relative flex min-h-[76vh] items-center justify-center overflow-hidden py-24 sm:py-32 lg:py-36">
        <img
          src="./images/cta-pour-espresso.jpg"
          alt="Golden crema espresso pouring into crystal glass"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#8E4314]/90 via-[#B45E26]/65 to-[#B45E26]/80" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-block rounded-full bg-white px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.22em] text-[#B45E26] uppercase">
            07 / Elevate Your Morning
          </span>

          <h2 className="font-anton mt-6 text-6xl leading-[0.9] text-white uppercase sm:text-8xl lg:text-[7rem]">
            Taste The
            <span className="block text-[#FAF6F0]">Extraordinary</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed font-medium text-white/90 sm:text-lg">
            Reserve small-batch single-origin beans roasted this week, or order
            our signature whipped frappes and espresso creations.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onExplore}
              data-cursor="SHOP"
              className="group inline-flex items-center gap-3 rounded-full bg-[#1B4D2E] px-8 py-4 text-xs font-bold tracking-[0.18em] text-white uppercase shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#143A22]"
            >
              <span>Shop Fresh Roasts</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="rounded-full bg-white px-8 py-4 text-xs font-bold tracking-[0.18em] text-[#2B1810] uppercase shadow-lg transition-all hover:scale-105 hover:bg-[#FAF6F0]"
            >
              View Your Bag
            </button>
          </div>
        </div>
      </div>

      {/* Clean Cream Footer Bar Matching Video */}
      <div className="bg-[#FAF6F0] py-6 text-[#2B1810]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <span className="font-anton text-lg tracking-wide text-[#2B1810] uppercase">
              COFFEE &amp; CO.
            </span>
            <span className="text-[#5C4336]">·</span>
            <span className="font-medium text-[#5C4336]">
              Artisanal Roastery &amp; Frappe Bar
            </span>
          </div>
          <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#5C4336] uppercase">
            Copyright © 2026 COFFEE &amp; CO. All Rights Reserved
          </div>
        </div>
      </div>
    </footer>
  );
}
