import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flame, Disc, Droplets } from 'lucide-react';
import { EXPERIENCE_STAGES } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const STAGE_ICONS = {
  roast: Flame,
  grind: Disc,
  extract: Droplets,
};

export default function CoffeeExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-header', {
        y: 24,
        opacity: 0.9,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentStage = EXPERIENCE_STAGES[activeIndex];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1B4D2E] py-24 text-[#FAF6F0] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="exp-header mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#F7B035] px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.2em] text-[#2B1810] uppercase">
              03 / Coffee Experience
            </span>
            <h2 className="font-anton mt-4 text-5xl leading-[0.95] text-white uppercase sm:text-6xl lg:text-7xl">
              The Ritual of{' '}
              <span className="text-[#F7B035]">Extraction</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#FAF6F0]/85">
            Select each stage below to see how raw green cherries transform into
            rich, aromatic liquid gold.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Stage Selector */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {EXPERIENCE_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.id];
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="STAGE"
                  className={`group flex items-start gap-5 rounded-3xl p-6 text-left transition-all duration-300 ${
                    isActive
                      ? 'bg-[#FAF6F0] text-[#2B1810] shadow-2xl'
                      : 'border border-white/20 bg-white/10 text-white hover:bg-white/15'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isActive
                        ? 'bg-[#B45E26] text-white'
                        : 'bg-white/15 text-[#F7B035]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[11px] font-bold tracking-[0.18em] uppercase ${
                          isActive ? 'text-[#B45E26]' : 'text-[#F7B035]'
                        }`}
                      >
                        Stage {stage.step}
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isActive ? 'text-[#2B1810]/70' : 'text-white/75'
                        }`}
                      >
                        {stage.metricValue}
                      </span>
                    </div>
                    <h3 className="font-anton mt-1 text-2xl uppercase">
                      {stage.title}
                    </h3>
                    <p
                      className={`mt-1 font-mono text-[11px] ${
                        isActive ? 'text-[#5C4336]' : 'text-white/75'
                      }`}
                    >
                      {stage.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Animated Visual */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#FAF6F0] p-4 text-[#2B1810] shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.4rem]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentStage.id}
                    src={currentStage.image}
                    alt={currentStage.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#F3ECE1] p-5"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#B45E26] uppercase">
                      {currentStage.metricLabel}
                    </span>
                    <div className="font-anton text-3xl text-[#2B1810]">
                      {currentStage.metricValue}
                    </div>
                  </div>
                  <div className="hidden h-10 w-px bg-[#2B1810]/15 sm:block" />
                  <p className="max-w-md text-sm leading-relaxed text-[#5C4336]">
                    {currentStage.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
