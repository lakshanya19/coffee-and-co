import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';
import { BEST_SELLERS } from '../data/products';
import { useCart } from '../context/CartContext';

const CATEGORIES = ['All', 'Single Origin', 'Signature Blends'];

const CARD_BADGES = ['#B45E26', '#DF6C6C', '#9AA818', '#E5931A'];

export default function BestSellers() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { addToCart, setSelectedProduct } = useCart();

  const filtered =
    activeCategory === 'All'
      ? BEST_SELLERS
      : BEST_SELLERS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="bestsellers"
      className="relative bg-[#FAF6F0] py-24 text-[#2B1810] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header + Filter */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#B45E26] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
              04 / Best Sellers
            </span>
            <h2 className="font-anton mt-4 text-5xl leading-[0.95] text-[#2B1810] uppercase sm:text-6xl lg:text-7xl">
              Roastery <span className="text-[#B45E26]">Vault</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition-all ${
                  activeCategory === cat
                    ? 'bg-[#1B4D2E] text-white shadow-md'
                    : 'bg-[#F3ECE1] text-[#2B1810] hover:bg-[#E7DEC9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product, idx) => {
            const badgeBg = CARD_BADGES[idx % CARD_BADGES.length];
            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_14px_40px_rgba(43,24,16,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(43,24,16,0.13)]"
              >
                <div
                  onClick={() => setSelectedProduct(product)}
                  data-cursor="VIEW"
                  className="relative aspect-[4/5] cursor-pointer overflow-hidden p-3"
                >
                  <div className="h-full w-full overflow-hidden rounded-2xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                  </div>

                  <div className="absolute top-6 right-6 rounded-full bg-white px-3.5 py-1 font-mono text-xs font-bold text-[#2B1810] shadow-md">
                    ${product.price.toFixed(2)}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(product);
                    }}
                    aria-label={`View details for ${product.name}`}
                    className="absolute right-6 bottom-6 flex h-9 w-9 items-center justify-center rounded-full bg-[#1B4D2E] text-white opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 hover:scale-110"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 pt-2">
                  <div>
                    <span
                      style={{ backgroundColor: badgeBg }}
                      className="inline-block rounded-full px-3 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-white uppercase"
                    >
                      {product.roast} · {product.weight}
                    </span>
                    <h3 className="font-anton mt-2.5 text-2xl text-[#2B1810] uppercase">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#5C4336]">
                      {product.notes.join(' · ')}
                    </p>
                  </div>

                  <button
                    onClick={() => addToCart(product, 1, 'Whole Bean')}
                    data-cursor="ADD"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1B4D2E] py-3 text-[11px] font-bold tracking-[0.16em] text-white uppercase transition-all hover:bg-[#143A22]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
