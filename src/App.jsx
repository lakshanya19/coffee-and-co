import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OurStory from './components/OurStory';
import SignatureCollection from './components/SignatureCollection';
import CoffeeExperience from './components/CoffeeExperience';
import BestSellers from './components/BestSellers';
import WhyChooseUs from './components/WhyChooseUs';
import VisitCafe from './components/VisitCafe';
import FinalCTA from './components/FinalCTA';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';

gsap.registerPlugin(ScrollTrigger);

function ToastBanner() {
  const { toastMessage } = useCart();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-6 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#1B4D2E] px-5 py-3 text-white shadow-2xl"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#1B4D2E]">
            <Check className="h-3 w-3" />
          </span>
          <span className="text-xs font-semibold tracking-wide">
            {toastMessage}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AppContent() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const scrollToTarget = (selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF6F0] text-[#2B1810]">
      <CustomCursor />
      <Navbar onNavigate={scrollToTarget} />

      <main>
        <HeroSection onExplore={() => scrollToTarget('#signature')} />
        <OurStory />
        <SignatureCollection />
        <CoffeeExperience />
        <WhyChooseUs />
        <VisitCafe />
      </main>

      <FinalCTA onExplore={() => scrollToTarget('#signature')} />
      <ProductModal />
      <CartDrawer />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
