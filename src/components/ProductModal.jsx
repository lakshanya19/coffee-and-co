import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Check, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

function VisualToppingLayers({ selectedAddOns }) {
  const hasType = (type) => selectedAddOns.some((a) => a.type === type);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <AnimatePresence>
        {/* Whipped Cream Cloud Layer */}
        {hasType('whipped-cream') && (
          <motion.div
            key="whipped-cream"
            initial={{ opacity: 0, y: -28, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="absolute top-3 left-1/2 flex -translate-x-1/2 items-end"
          >
            <div className="h-10 w-16 -mr-4 rounded-full bg-[#FFFDF8]/95 shadow-md blur-[0.3px]" />
            <div className="h-14 w-24 -mr-4 rounded-full bg-white/95 shadow-lg" />
            <div className="h-11 w-16 rounded-full bg-[#FFFDF8]/95 shadow-md" />
          </motion.div>
        )}

        {/* Golden Caramel Drizzle Ribbons */}
        {hasType('caramel-drizzle') && (
          <motion.svg
            key="caramel-drizzle"
            initial={{ opacity: 0, pathLength: 0, y: -15 }}
            animate={{ opacity: 1, pathLength: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
            viewBox="0 0 320 120"
            className="absolute top-4 left-0 w-full drop-shadow-md"
          >
            <path
              d="M20,25 Q70,70 110,28 T200,34 T290,26"
              fill="none"
              stroke="#D98218"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M40,42 Q95,90 155,40 T265,48"
              fill="none"
              stroke="#F7B035"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </motion.svg>
        )}

        {/* Rich Chocolate Sauce / Fudge Drizzle */}
        {hasType('chocolate-sauce') && (
          <motion.svg
            key="chocolate-sauce"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            viewBox="0 0 320 120"
            className="absolute top-6 left-0 w-full drop-shadow-lg"
          >
            <path
              d="M15,28 Q60,82 115,32 T215,38 T305,24"
              fill="none"
              stroke="#3B1A0E"
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <path
              d="M45,48 Q110,92 175,45 T275,52"
              fill="none"
              stroke="#5A2815"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </motion.svg>
        )}

        {/* Fresh Strawberry Pieces & Berry Puree */}
        {(hasType('strawberry-pieces') || hasType('strawberry-puree')) && (
          <motion.div
            key="strawberry-layer"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-x-6 top-8 flex flex-wrap justify-between gap-3"
          >
            {hasType('strawberry-pieces') &&
              [
                { rotate: '-18deg', top: '0px' },
                { rotate: '22deg', top: '14px' },
                { rotate: '-8deg', top: '6px' },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{ transform: `rotate(${s.rotate})`, marginTop: s.top }}
                  className="h-7 w-7 rounded-t-full rounded-b-[45%] border-2 border-[#FFCDD2] bg-[#D32F2F] shadow-lg"
                />
              ))}
            {hasType('strawberry-puree') && (
              <div className="h-3 w-full rounded-full bg-gradient-to-r from-[#E53935]/70 via-[#FF8A80]/80 to-[#C62828]/75 shadow-sm" />
            )}
          </motion.div>
        )}

        {/* Ceremonial Matcha Dusting Sparkles */}
        {hasType('matcha-dust') && (
          <motion.div
            key="matcha-dust"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-x-10 top-6 flex flex-wrap justify-around gap-3"
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ y: -12, opacity: 0 }}
                animate={{ y: 0, opacity: 0.9 }}
                transition={{ delay: i * 0.025 }}
                className="h-2 w-2 rounded-full bg-[#6E991B] shadow-sm"
              />
            ))}
          </motion.div>
        )}

        {/* Vanilla Ice Cream Scoop */}
        {hasType('ice-cream') && (
          <motion.div
            key="ice-cream"
            initial={{ opacity: 0, scale: 0.6, y: -25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="absolute top-6 right-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F5E6D3] bg-[#FFF8E7] shadow-2xl"
          >
            <span className="font-mono text-[8px] font-bold tracking-wider text-[#8E5026] uppercase">
              Scoop
            </span>
          </motion.div>
        )}

        {/* Toasted Almond Flakes */}
        {hasType('almonds') && (
          <motion.div
            key="almonds"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute inset-x-8 top-10 flex justify-around"
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                style={{ transform: `rotate(${i * 35}deg)` }}
                className="h-2.5 w-4 rounded-full border border-[#8D6E63] bg-[#F5DEB3] shadow-sm"
              />
            ))}
          </motion.div>
        )}

        {/* Golden Butter Pat */}
        {hasType('butter') && (
          <motion.div
            key="butter"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="absolute top-8 left-8 h-9 w-12 rotate-6 rounded-md border border-[#E6B800] bg-[#FFE066]/95 shadow-lg"
          />
        )}

        {/* Extra Ice Cubes */}
        {hasType('ice') && (
          <motion.div
            key="ice"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-14 right-5 flex gap-2"
          >
            {[0, 1].map((i) => (
              <span
                key={i}
                style={{ transform: `rotate(${i === 0 ? '-14deg' : '12deg'})` }}
                className="h-7 w-7 rounded-md border border-white/80 bg-white/40 backdrop-blur-sm shadow-md"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Customizations Tag Strip at Bottom of Preview */}
      {selectedAddOns.length > 0 && (
        <div className="absolute right-4 bottom-4 left-4 flex flex-wrap gap-1.5">
          {selectedAddOns.map((addon) => (
            <motion.span
              key={addon.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="rounded-full bg-[#0B4D2C]/92 px-3 py-1 font-mono text-[9px] font-bold tracking-wider text-white uppercase shadow-md backdrop-blur-sm"
            >
              + {addon.name}
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState([]);

  useEffect(() => {
    if (selectedProduct) {
      setQuantity(1);
      setSelectedAddOnIds([]);
    }
  }, [selectedProduct]);

  const toggleAddOn = (id) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addOnList = selectedProduct?.addOns || [];
  const selectedAddOns = addOnList.filter((a) => selectedAddOnIds.includes(a.id));
  const addOnsPrice = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = (selectedProduct?.price || 0) + addOnsPrice;
  const totalPrice = unitPrice * quantity;

  return (
    <AnimatePresence>
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[2rem] bg-[#FAF6F0] text-[#2B1810] shadow-2xl md:grid-cols-12 md:overflow-hidden"
          >
            <button
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product customization"
              className="absolute top-4 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2B1810] shadow-md transition-colors hover:bg-[#0B4D2C] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Live Preview with Animated Add-On Toppings */}
            <div
              style={{ background: selectedProduct.cardGradient || selectedProduct.accentBg || '#F3ECE1' }}
              className="relative flex aspect-[4/3] items-center justify-center md:col-span-6 md:aspect-auto md:min-h-[480px]"
            >
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className={
                  selectedProduct.isCutout
                    ? 'h-[90%] w-[90%] object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.35)]'
                    : 'h-full w-full object-cover'
                }
              />
              <VisualToppingLayers selectedAddOns={selectedAddOns} />

              <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-[#2B1810] uppercase shadow-sm">
                Live Preview
              </div>
            </div>

            {/* Right Interactive Add-Ons & Price Panel */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6 md:max-h-[92vh] md:overflow-y-auto">
              <div>
                <span
                  style={{ backgroundColor: selectedProduct.accentPill || '#B45E26' }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-white uppercase"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>
                    {selectedProduct.category} · {selectedProduct.weight}
                  </span>
                </span>

                <h3 className="font-anton mt-3 text-3xl text-[#2B1810] uppercase sm:text-4xl">
                  {selectedProduct.name}
                </h3>

                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-mono text-2xl font-bold text-[#0B4D2C]">
                    ₹{unitPrice}
                  </span>
                  {addOnsPrice > 0 && (
                    <span className="font-mono text-xs text-[#5C4336]">
                      (Base ₹{selectedProduct.price} + Add-ons ₹{addOnsPrice})
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#5C4336] sm:text-sm">
                  {selectedProduct.description}
                </p>

                {/* Interactive Add-Ons List */}
                <div className="mt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C4336] uppercase">
                      Customize Your Add-Ons
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#0B4D2C]">
                      {selectedAddOns.length} selected
                    </span>
                  </div>

                  <div className="space-y-2">
                    {addOnList.map((addon) => {
                      const active = selectedAddOnIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddOn(addon.id)}
                          className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-2.5 text-left transition-all ${
                            active
                              ? 'border-[#0B4D2C] bg-[#0B4D2C]/8 text-[#0B4D2C]'
                              : 'border-[#2B1810]/10 bg-white text-[#2B1810] hover:border-[#2B1810]/30'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors ${
                                active
                                  ? 'border-[#0B4D2C] bg-[#0B4D2C] text-white'
                                  : 'border-[#2B1810]/25 bg-transparent'
                              }`}
                            >
                              {active && <Check className="h-3 w-3" />}
                            </span>
                            <span className="text-xs font-bold">
                              {addon.name}
                            </span>
                            {addon.visual && (
                              <span className="rounded-full bg-[#F3ECE1] px-2 py-0.5 font-mono text-[8px] font-bold text-[#8E5026] uppercase">
                                Visual
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-xs font-bold">
                            {addon.price === 0 ? 'Free' : `+₹${addon.price}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="mt-7 flex items-center gap-3 border-t border-[#2B1810]/10 pt-5">
                <div className="flex items-center rounded-full bg-[#F3ECE1]">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3 text-[#2B1810] hover:text-[#0B4D2C]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono text-xs font-bold text-[#2B1810]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-3 text-[#2B1810] hover:text-[#0B4D2C]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    addToCart(selectedProduct, quantity, selectedAddOns);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 rounded-full bg-[#0B4D2C] py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase shadow-md transition-all hover:bg-[#083820]"
                >
                  Add to Cart · ₹{totalPrice}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
