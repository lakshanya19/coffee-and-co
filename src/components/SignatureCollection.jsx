import { useState } from 'react';
import { Plus, SlidersHorizontal, Sparkles } from 'lucide-react';
import { CAFE_MENU } from '../data/products';
import { useCart } from '../context/CartContext';

const CATEGORIES = [
  'All Items (8)',
  'Frappes',
  'Coffee & Signature Drinks',
  'Desserts & Bites',
];

export default function SignatureCollection() {
  const [activeCategory, setActiveCategory] = useState('All Items (8)');
  const { addToCart, setSelectedProduct } = useCart();

  const filtered =
    activeCategory === 'All Items (8)'
      ? CAFE_MENU
      : CAFE_MENU.filter((item) => item.category === activeCategory);

  return (
    <section
      id="signature"
      className="relative bg-[#F3ECE1] py-24 text-[#2B1810] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#1B4D2E] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#F7B035]" />
              <span>02 / The Café Menu</span>
            </span>
            <h2 className="font-anton mt-4 text-5xl leading-[0.95] text-[#2B1810] uppercase sm:text-6xl lg:text-7xl">
              Crafted <span className="text-[#1B4D2E]">To Order</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed font-medium text-[#5C4336]">
            Explore our complete 8-item café menu. Click{' '}
            <strong className="text-[#1B4D2E]">Customize</strong> on any item to
            layer visual toppings and watch your drink update live.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="mb-12 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase transition-all ${
                activeCategory === cat
                  ? 'bg-[#0B4D2C] text-white shadow-md'
                  : 'bg-white text-[#2B1810] hover:bg-[#FAF6F0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sophisticated 2 / 4 Editorial Product Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_14px_42px_rgba(43,24,16,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_54px_rgba(43,24,16,0.14)]"
            >
              {/* Color-Framed Realistic Food Photography */}
              <div
                onClick={() => setSelectedProduct(product)}
                data-cursor="CUSTOMIZE"
                style={{ backgroundColor: product.accentBg }}
                className="relative aspect-[4/4] cursor-pointer overflow-hidden p-3.5"
              >
                <div
                  style={product.isCutout ? { background: product.cardGradient } : undefined}
                  className={`h-full w-full overflow-hidden rounded-[1.4rem] ${
                    product.isCutout ? 'flex items-center justify-center p-2' : 'bg-white'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    decoding="async"
                    className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-106 ${
                      product.isCutout
                        ? 'object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.3)]'
                        : 'object-cover'
                    }`}
                  />
                </div>

                {/* Top Left Badge */}
                <div
                  style={{ backgroundColor: product.accentPill }}
                  className="absolute top-6 left-6 rounded-full px-3 py-1 font-mono text-[9px] font-bold tracking-[0.14em] text-white uppercase shadow-md"
                >
                  {product.badge}
                </div>

                {/* Floating Price Pill in INR */}
                <div className="absolute top-6 right-6 rounded-full bg-white px-3.5 py-1 font-mono text-xs font-bold text-[#2B1810] shadow-md">
                  ₹{product.price}
                </div>

                {/* Veg / Dietary Dot */}
                <div
                  title={product.dietary}
                  className="absolute right-6 bottom-6 flex h-6 w-6 items-center justify-center rounded-md border-2 border-[#0B4D2C] bg-white shadow-sm"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0B4D2C]" />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#8E5026] uppercase">
                      {product.category}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#5C4336]">
                      {product.weight}
                    </span>
                  </div>

                  <h3 className="font-anton mt-1.5 text-2xl leading-tight text-[#2B1810] uppercase">
                    {product.name}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5C4336]">
                    {product.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-col gap-2 border-t border-[#2B1810]/10 pt-4">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    data-cursor="ADD-ONS"
                    className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#2B1810] py-2 text-[11px] font-bold tracking-[0.14em] text-[#2B1810] uppercase transition-all hover:bg-[#2B1810] hover:text-white"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>Customize / Add-Ons</span>
                  </button>

                  <button
                    onClick={() => addToCart(product, 1, [])}
                    data-cursor="ADD"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B4D2C] py-2.5 text-[11px] font-bold tracking-[0.14em] text-white uppercase transition-all hover:bg-[#083820]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add to Cart · ₹{product.price}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
