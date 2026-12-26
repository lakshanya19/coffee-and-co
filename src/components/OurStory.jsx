import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function OurStory() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
        y: 28,
        opacity: 0.9,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });

      gsap.to(imageRef.current, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF6F0] py-24 text-[#2B1810] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="story-reveal mb-12 flex items-center gap-4">
          <span className="rounded-full bg-[#1B4D2E] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
            01 / Our Story
          </span>
          <div className="h-px flex-1 bg-[#2B1810]/15" />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Parallax Photo */}
          <div className="story-reveal relative lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white bg-[#F3ECE1] shadow-[0_24px_60px_rgba(43,24,16,0.12)]">
              <img
                ref={imageRef}
                src="./images/story-roastery.jpg"
                alt="Artisanal copper drum coffee roaster pouring freshly roasted beans"
                loading="lazy"
                className="h-[112%] w-full object-cover object-center will-change-transform"
              />
            </div>

            {/* Color-Pop Stat Badge */}
            <div className="-mt-10 ml-4 mr-4 rounded-2xl bg-[#B45E26] p-6 text-white shadow-xl sm:absolute sm:-right-6 sm:bottom-8 sm:m-0 sm:w-64">
              <div className="font-mono text-[10px] tracking-[0.2em] text-white/80 uppercase">
                Roast Philosophy
              </div>
              <div className="font-anton mt-1 text-3xl uppercase">
                1,850+ MASL
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-white/90">
                High-altitude single-estate harvests sourced directly from
                partner farms in Huila, Sidama, and Antigua.
              </p>
            </div>
          </div>

          {/* Right Bold Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-6">
            <h2 className="story-reveal font-anton text-5xl leading-[0.95] text-[#2B1810] uppercase sm:text-6xl lg:text-7xl">
              Crafted for{' '}
              <span className="text-[#B45E26]">Bold Flavors</span> &amp; Pure
              Aroma.
            </h2>

            <p className="story-reveal mt-8 text-base leading-relaxed text-[#5C4336] sm:text-lg">
              At Coffee &amp; Co., we believe every cup should be an explosion
              of character. We roast exclusively in small 12-kilogram
              copper-drum batches, resting each lot until its natural sugars and
              bright aromatics reach peak harmony.
            </p>

            <p className="story-reveal mt-4 text-base leading-relaxed text-[#5C4336] sm:text-lg">
              From signature whipped frappes infused with real cacao, Uji
              matcha, and crushed berries to 9-bar single-origin espresso, every
              pour is vibrant, fresh, and unforgettable.
            </p>

            <div className="story-reveal mt-10 grid grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#F3ECE1] p-4 text-center">
                <div className="font-anton text-3xl text-[#1B4D2E] sm:text-4xl">
                  12 KG
                </div>
                <div className="mt-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#5C4336] uppercase">
                  Batch Limit
                </div>
              </div>
              <div className="rounded-2xl bg-[#F3ECE1] p-4 text-center">
                <div className="font-anton text-3xl text-[#DF6C6C] sm:text-4xl">
                  100%
                </div>
                <div className="mt-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#5C4336] uppercase">
                  Arabica Beans
                </div>
              </div>
              <div className="rounded-2xl bg-[#F3ECE1] p-4 text-center">
                <div className="font-anton text-3xl text-[#E5931A] sm:text-4xl">
                  72 HR
                </div>
                <div className="mt-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#5C4336] uppercase">
                  Fresh Dispatch
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
