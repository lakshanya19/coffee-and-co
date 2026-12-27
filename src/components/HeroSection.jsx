import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CAFE_MENU } from '../data/products';
import { useCart } from '../context/CartContext';

const HERO_FLAVORS = [
  {
    id: 'mocha',
    name: 'Classic Mocha Frappe',
    tagline: 'Roasted Cacao · Double Espresso',
    bgGradient:
      'radial-gradient(circle at 50% 44%, #C97238 0%, #9E4E1E 62%, #78350F 100%)',
    stickerColor: '#3B1E0E',
    image: './images/hero-cutout-mocha.png',
    menuIndex: 5, // Mocha Velvet
  },
  {
    id: 'strawberry',
    name: 'Strawberry Cream Frappe',
    tagline: 'Wild Berry · Chantilly Cream',
    bgGradient:
      'radial-gradient(circle at 50% 44%, #EE8986 0%, #D96B6B 62%, #B44D4D 100%)',
    stickerColor: '#B93E3E',
    image: './images/hero-cutout-strawberry.png',
    menuIndex: 2, // Strawberry Cream Frappe
  },
  {
    id: 'matcha',
    name: 'Ceremonial Matcha Frappe',
    tagline: 'First-Harvest Uji Matcha',
    bgGradient:
      'radial-gradient(circle at 50% 44%, #BAC92A 0%, #9AA818 62%, #727D0C 100%)',
    stickerColor: '#255820',
    image: './images/hero-cutout-matcha.png',
    menuIndex: 0, // Ceremonial Matcha Frappe
  },
  {
    id: 'caramel',
    name: 'Golden Caramel Frappe',
    tagline: 'Burnt Muscovado · Cream Swirl',
    bgGradient:
      'radial-gradient(circle at 50% 44%, #F7AF38 0%, #E2931B 62%, #B87008 100%)',
    stickerColor: '#B5630A',
    image: './images/hero-cutout-caramel.png',
    menuIndex: 1, // Golden Caramel Frappe
  },
];

function CoffeeCoSticker({ size = 'md' }) {
  const dim =
    size === 'lg'
      ? 'h-14 w-14 sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px]'
      : 'h-9 w-9 sm:h-10 sm:w-10';
  return (
    <div
      className={`pointer-events-none flex flex-col items-center justify-center rounded-full border-[1.5px] border-white/75 bg-black/15 text-center opacity-90 backdrop-blur-[1.5px] mix-blend-normal ${dim}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={size === 'lg' ? 'mb-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4' : 'mb-0.5 h-2.5 w-2.5'}
      >
        <ellipse
          cx="12"
          cy="12"
          rx="7"
          ry="9.5"
          transform="rotate(20 12 12)"
          fill="rgba(255,250,242,0.9)"
        />
        <path
          d="M11 4.5 C13.5 9.5, 9.5 14, 13 19.5"
          stroke="rgba(25,12,6,0.65)"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-anton leading-[0.9] tracking-[0.06em] text-white/95 uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] ${size === 'lg' ? 'text-[9px] sm:text-[10px] lg:text-[11px]' : 'text-[5.5px] sm:text-[6.5px]'
          }`}
      >
        COFFEE
        <br />
        &amp; CO.
      </span>
    </div>
  );
}

/* ===== Flavor-Matched Hyper-Realistic Floating Props ===== */
function FloatingBean({ className }) {
  return (
    <svg viewBox="0 0 60 80" className={`drop-shadow-[0_16px_24px_rgba(0,0,0,0.38)] ${className}`}>
      <defs>
        <radialGradient id="beanGradReal" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#945328" />
          <stop offset="50%" stopColor="#4A220B" />
          <stop offset="100%" stopColor="#1B0902" />
        </radialGradient>
      </defs>
      <ellipse cx="30" cy="40" rx="24" ry="34" fill="url(#beanGradReal)" />
      <path d="M28 9 C39 28, 21 51, 32 71" stroke="#140501" strokeWidth="4.8" fill="none" strokeLinecap="round" />
      <ellipse cx="19" cy="24" rx="5.5" ry="12" fill="#C48554" fillOpacity="0.28" />
    </svg>
  );
}

function FloatingStrawberry({ className }) {
  return (
    <svg viewBox="0 0 80 96" className={`drop-shadow-[0_16px_26px_rgba(0,0,0,0.32)] ${className}`}>
      <defs>
        <radialGradient id="strawGrad" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FF5F6D" />
          <stop offset="55%" stopColor="#D62839" />
          <stop offset="100%" stopColor="#7F0F1C" />
        </radialGradient>
      </defs>
      {/* Green Calyx Leaves */}
      <path d="M40 24 C28 12, 16 18, 18 28 C26 24, 34 28, 40 30 Z" fill="#2E7D32" />
      <path d="M40 24 C52 12, 64 18, 62 28 C54 24, 46 28, 40 30 Z" fill="#388E3C" />
      <path d="M40 22 C35 8, 45 8, 40 22 Z" fill="#1B5E20" />
      {/* Berry Body */}
      <path
        d="M14 34 C12 20, 68 20, 66 34 C64 60, 48 86, 40 90 C32 86, 16 60, 14 34 Z"
        fill="url(#strawGrad)"
      />
      {/* Highlight */}
      <ellipse cx="26" cy="44" rx="5" ry="12" transform="rotate(-12 26 44)" fill="#FFC1C6" fillOpacity="0.38" />
      {/* Golden Seeds */}
      {[
        [28, 40], [42, 38], [54, 42],
        [24, 54], [36, 52], [48, 54], [56, 56],
        [30, 68], [42, 66], [50, 70], [40, 79],
      ].map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="1.6" ry="2.6" fill="#FFE082" opacity="0.88" />
      ))}
    </svg>
  );
}

function FloatingMatchaLeaf({ className }) {
  return (
    <svg viewBox="0 0 80 80" className={`drop-shadow-[0_14px_22px_rgba(0,0,0,0.3)] ${className}`}>
      <defs>
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9ED14A" />
          <stop offset="55%" stopColor="#4F8A24" />
          <stop offset="100%" stopColor="#234A10" />
        </linearGradient>
      </defs>
      <path d="M12 68 C10 30, 38 10, 68 12 C70 42, 48 70, 12 68 Z" fill="url(#leafGrad)" />
      <path d="M14 66 Q40 40 66 14" stroke="#CBE88A" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function FloatingCaramelCube({ className }) {
  return (
    <svg viewBox="0 0 70 70" className={`drop-shadow-[0_14px_24px_rgba(0,0,0,0.34)] ${className}`}>
      <defs>
        <linearGradient id="caraTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE19C" />
          <stop offset="100%" stopColor="#E69B2E" />
        </linearGradient>
        <linearGradient id="caraSide" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C87510" />
          <stop offset="100%" stopColor="#7C3F04" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="50" height="50" rx="12" fill="url(#caraSide)" />
      <rect x="10" y="10" width="50" height="36" rx="12" fill="url(#caraTop)" />
      <ellipse cx="26" cy="22" rx="8" ry="4" fill="#FFF4D6" fillOpacity="0.55" />
    </svg>
  );
}

function FlavorAtmosphereProps({ flavorId }) {
  const spots = [
    { pos: 'top-[14%] left-[4%] md:top-[22%] md:left-[7%]', size: 'h-12 w-10 sm:h-16 sm:w-14 md:h-20 md:w-16', rot: -22, delay: 0.05 },
    { pos: 'top-[36%] left-[2%] md:top-[48%] md:left-[12%]', size: 'h-9 w-8 sm:h-12 sm:w-10 md:h-14 md:w-12', rot: 28, delay: 0.12 },
    { pos: 'top-[13%] right-[4%] md:top-[20%] md:right-[7%]', size: 'h-12 w-10 sm:h-16 sm:w-14 md:h-20 md:w-16', rot: 20, delay: 0.08 },
    { pos: 'top-[34%] right-[2%] md:top-[46%] md:right-[12%]', size: 'h-9 w-8 sm:h-12 sm:w-10 md:h-14 md:w-12', rot: -26, delay: 0.15 },
    { pos: 'bottom-[34%] left-[3%] md:bottom-[24%] md:left-[5%]', size: 'h-8 w-7 sm:h-10 sm:w-9 md:h-12 md:w-10', rot: -14, delay: 0.18 },
    { pos: 'bottom-[32%] right-[3%] md:bottom-[22%] md:right-[5%]', size: 'h-8 w-7 sm:h-10 sm:w-9 md:h-12 md:w-10', rot: 32, delay: 0.2 },
  ];

  const renderProp = (idx) => {
    if (flavorId === 'strawberry') return <FloatingStrawberry className="h-full w-full" />;
    if (flavorId === 'matcha') return <FloatingMatchaLeaf className="h-full w-full" />;
    if (flavorId === 'caramel') {
      return idx % 2 === 0 ? (
        <FloatingCaramelCube className="h-full w-full" />
      ) : (
        <FloatingBean className="h-full w-full" />
      );
    }
    return <FloatingBean className="h-full w-full" />;
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={flavorId}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {spots.map((s, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.55, y: 24, rotate: s.rot - 20 }}
            animate={{
              opacity: 0.94,
              scale: 1,
              y: [0, -10, 0],
              rotate: [s.rot, s.rot + 6, s.rot],
            }}
            transition={{
              opacity: { duration: 0.4, delay: s.delay },
              scale: { type: 'spring', stiffness: 200, damping: 18, delay: s.delay },
              y: { duration: 4 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 5 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' },
            }}
            className={`absolute ${s.pos} ${s.size}`}
          >
            {renderProp(idx)}
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

export default function HeroSection({ onExplore }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { setSelectedProduct } = useCart();

  const count = HERO_FLAVORS.length;
  const currentFlavor = HERO_FLAVORS[activeIndex];

  const handleStep = (delta) => {
    setActiveIndex((prev) => (prev + delta + count) % count);
  };

  const handleOrderNow = () => {
    const product = CAFE_MENU[currentFlavor.menuIndex] || CAFE_MENU[0];
    setSelectedProduct(product);
  };

  const getRelativeSlot = (idx) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="hero"
      style={{ background: currentFlavor.bgGradient }}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-16 transition-all duration-700"
    >
      {/* Dynamic Flavor-Matched Floating Ingredients (Strawberries / Matcha Leaves / Caramel / Beans) */}
      <FlavorAtmosphereProps flavorId={currentFlavor.id} />

      {/* Main Stage: tight vertical fit so COFFEE + big wider drinks fit cleanly in a single viewport */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-end justify-center px-4 sm:px-6 lg:px-10">
        {/* Giant Background COFFEE Typography — ~95% height of Hero stage */}
        <div className="pointer-events-none absolute inset-x-0 inset-y-0 z-0 flex items-center justify-center overflow-hidden select-none">
          <h1
            style={{ fontFamily: '"Anton", sans-serif' }}
            className="text-center text-[39vw] leading-[0.75] tracking-[0.01em] text-[#FAF6F0]/95 uppercase origin-center scale-y-[1.85] sm:scale-y-[1.6] lg:scale-y-[1.35] drop-shadow-[0_18px_45px_rgba(0,0,0,0.16)] sm:text-[34vw] lg:text-[28vw] xl:text-[26vw]"
          >
            COFFEE
          </h1>
        </div>

        {/* 3-Cup Transparent Cutout Carousel — Swipeable & Clickable */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -55 || info.velocity.x < -350) {
              handleStep(1);
            } else if (info.offset.x > 55 || info.velocity.x > 350) {
              handleStep(-1);
            }
          }}
          className="relative z-20 flex h-[450px] w-full cursor-grab items-end justify-center overflow-hidden active:cursor-grabbing sm:h-[490px] lg:h-[520px]"
        >
          {HERO_FLAVORS.map((flavor, idx) => {
            const slot = getRelativeSlot(idx);
            const isCenter = slot === 0;
            const isLeft = slot === -1;
            const isRight = slot === 1;
            const isHidden = !isCenter && !isLeft && !isRight;

            const targetX = isCenter
              ? 0
              : isLeft
                ? -320
                : isRight
                  ? 320
                  : slot < 0
                    ? -600
                    : 600;

            // Tuck bottom ~20% behind the curved cream wave
            const targetY = isCenter ? 105 : 148;
            const targetScale = isCenter ? 1 : 0.72;
            const targetOpacity = isHidden ? 0 : isCenter ? 1 : 0.96;

            return (
              <motion.div
                key={flavor.id}
                onClick={() => (isCenter ? handleOrderNow() : setActiveIndex(idx))}
                animate={{
                  x: targetX,
                  y: targetY,
                  scale: targetScale,
                  opacity: targetOpacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 175,
                  damping: 23,
                  mass: 0.9,
                }}
                style={{
                  zIndex: isCenter ? 30 : isLeft || isRight ? 20 : 10,
                }}
                className="absolute bottom-0 flex cursor-pointer flex-col items-center transition-[filter] hover:brightness-105"
                data-cursor={isCenter ? 'ORDER' : 'SWITCH'}
              >
                {/* Wider, fuller-bodied transparent cutout frappe */}
                <div
                  className={`relative flex items-end justify-center ${isCenter
                    ? 'h-[530px] w-[440px] sm:h-[550px] sm:w-[490px] lg:h-[600px] lg:w-[560px]'
                    : 'h-[395px] w-[340px] sm:h-[420px] sm:w-[380px] lg:h-[470px] lg:w-[420px]'
                    }`}
                >
                  <img
                    src={flavor.image}
                    alt={flavor.name}
                    draggable={false}
                    loading="eager"
                    decoding="sync"
                    fetchPriority={isCenter ? 'high' : 'auto'}
                    className="h-full w-full scale-x-[1.12] select-none object-contain drop-shadow-[0_28px_40px_rgba(0,0,0,0.38)]"
                  />

                  {/* Small, seamless translucent printed logo sticker */}
                  <div
                    className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${isCenter ? 'bottom-[31%]' : 'bottom-[30%]'
                      }`}
                  >
                    <CoffeeCoSticker size={isCenter ? 'lg' : 'sm'} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Curved Cream Bottom Wave + Controls */}
      <div className="relative z-40 w-full bg-[#FAF6F0] text-[#1A110C]">
        <svg
          viewBox="0 0 1440 46"
          preserveAspectRatio="none"
          className="pointer-events-none -mt-9 block h-9 w-full sm:-mt-11 sm:h-11"
        >
          <path
            d="M0,36 C360,0 1080,0 1440,36 L1440,46 L0,46 Z"
            fill="#FAF6F0"
          />
        </svg>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 px-4 pt-3 pb-7 sm:px-6 lg:grid-cols-12 lg:px-10 lg:pb-8">
          {/* Left Editorial Description */}
          <div className="order-2 text-center lg:order-1 lg:col-span-4 lg:text-left">
            <div className="mb-1 inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.2em] text-[#8E5026] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0B4D2C]" />
              <span>
                {currentFlavor.name} · {currentFlavor.tagline}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed font-semibold tracking-[0.03em] text-[#3D2D23]/85 uppercase">
              Explore a realm of rich aromas with our freshly crafted frappes
              and signature espresso selection at Coffee &amp; Co.
            </p>
          </div>

          {/* Center Prev / ORDER NOW / Next Controls */}
          <div className="order-1 flex flex-wrap items-center justify-center gap-3 lg:order-2 lg:col-span-4">
            <button
              onClick={() => handleStep(-1)}
              aria-label="Previous flavor"
              className="inline-flex items-center gap-1 rounded-full bg-[#0B4D2C] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white shadow-sm transition-transform hover:scale-105 hover:bg-[#083820]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>

            <button
              onClick={handleOrderNow}
              data-cursor="ORDER"
              className="rounded-full border border-[#2B1810]/25 bg-white px-6 py-2.5 text-xs font-extrabold tracking-[0.12em] text-[#2B1810] uppercase shadow-sm transition-all hover:bg-[#2B1810] hover:text-white"
            >
              Order Now
            </button>

            <button
              onClick={() => handleStep(1)}
              aria-label="Next flavor"
              className="inline-flex items-center gap-1 rounded-full bg-[#0B4D2C] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white shadow-sm transition-transform hover:scale-105 hover:bg-[#083820]"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right 3-Column Stats */}
          <div className="order-3 flex items-center justify-center divide-x divide-[#2B1810]/15 lg:col-span-4 lg:justify-end">
            <button
              onClick={onExplore}
              className="pr-4 text-left transition-opacity hover:opacity-75"
            >
              <div className="font-anton text-xl text-[#0B4D2C]">8+</div>
              <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#5C4336] uppercase">
                Crafted Items
              </div>
            </button>
            <div className="px-4 text-left">
              <div className="font-anton text-xl text-[#0B4D2C]">20k+</div>
              <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#5C4336] uppercase">
                Happy Guests
              </div>
            </div>
            <div className="pl-4 text-left">
              <div className="font-anton text-xl text-[#0B4D2C]">100%</div>
              <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#5C4336] uppercase">
                Arabica Beans
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
