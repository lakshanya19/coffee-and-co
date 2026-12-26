import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#signature' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#visit' },
];

export default function Navbar({ onNavigate }) {
  const { totalItems, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <nav
            className={`relative flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
              scrolled
                ? 'glass-pill shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
                : 'border border-white/20 bg-black/25 shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-md md:border-transparent md:bg-transparent md:shadow-none md:backdrop-blur-none'
            }`}
          >
            {/* Circular Badge Logo matching video */}
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className="group flex items-center gap-2.5"
              data-cursor="HOME"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-black/15 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                <span className="text-center font-display text-[7px] leading-[1.05] font-extrabold tracking-wider text-white uppercase">
                  COFFEE
                  <br />
                  &amp; CO.
                </span>
              </div>
            </a>

            {/* Desktop Navigation — mathematically dead-center */}
            <ul className="hidden items-center gap-8 md:absolute md:left-1/2 md:flex md:-translate-x-1/2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="relative py-1 text-[11px] font-semibold tracking-[0.2em] text-white/90 uppercase transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Right Controls: ORDER NOW pill + Cart */}
            <div className="flex items-center gap-2.5">
              <a
                href="#signature"
                onClick={(e) => handleLinkClick(e, '#signature')}
                className="hidden rounded-full bg-white px-5 py-2 text-[11px] font-bold tracking-[0.16em] text-[#1A110C] uppercase shadow-sm transition-transform hover:scale-105 sm:inline-block"
              >
                Order Now
              </a>

              <button
                onClick={() => setIsCartOpen(true)}
                data-cursor="BAG"
                aria-label="Open shopping cart"
                className="relative flex h-9 items-center gap-2 rounded-full border border-white/30 bg-black/20 px-3.5 text-xs font-medium text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#1A110C]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="font-mono text-[11px] font-semibold">
                  {totalItems}
                </span>
              </button>

              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#0F0A07]/95 p-8 backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-extrabold tracking-[0.2em] text-[#F5EFE6]">
                COFFEE &amp; CO.
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6C29F]/25 text-[#F5EFE6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.07 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-serif text-4xl font-medium italic text-[#F5EFE6] transition-colors hover:text-[#C68B59]"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="border-t border-[#E6C29F]/15 pt-6 text-xs tracking-[0.15em] text-[#A69586] uppercase">
              Via Solferino 42, Brera — Milan
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
