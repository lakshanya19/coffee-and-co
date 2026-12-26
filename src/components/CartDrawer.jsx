import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

const FREE_SHIPPING_THRESHOLD = 999;

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
  } = useCart();

  const [view, setView] = useState('cart');
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    address: '',
  });

  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 49;

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => setView('cart'), 300);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setView('success');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-[85] flex w-full max-w-md flex-col bg-[#FAF6F0] text-[#2B1810] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2B1810]/10 px-6 py-5">
              <div className="flex items-center gap-3">
                {view === 'checkout' && (
                  <button
                    onClick={() => setView('cart')}
                    aria-label="Back to cart"
                    className="rounded-full p-1.5 text-[#2B1810] hover:bg-[#F3ECE1]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <h2 className="font-anton text-2xl text-[#2B1810] uppercase">
                  {view === 'cart' && 'Your Coffee Bag'}
                  {view === 'checkout' && 'Checkout'}
                  {view === 'success' && 'Order Confirmed'}
                </h2>
              </div>

              <button
                onClick={handleClose}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3ECE1] text-[#2B1810] transition-colors hover:bg-[#0B4D2C] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {view === 'success' ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0B4D2C]/15 text-[#0B4D2C]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-anton mt-6 text-3xl text-[#2B1810] uppercase">
                    Thank You, {customer.name || 'Guest'}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5C4336]">
                    Your freshly crafted order is being prepared. Confirmation
                    details have been sent to{' '}
                    <span className="font-semibold text-[#0B4D2C]">
                      {customer.email || 'your inbox'}
                    </span>
                    .
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-8 rounded-full bg-[#0B4D2C] px-7 py-3 text-xs font-bold tracking-[0.18em] text-white uppercase hover:bg-[#083820]"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-[#5C4336]/40" />
                  <p className="font-anton mt-4 text-2xl text-[#2B1810] uppercase">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#5C4336]">
                    Explore our 8-item café menu and customize your favorite
                    drinks or bakes to start your order.
                  </p>
                </div>
              ) : view === 'cart' ? (
                <>
                  {/* Free Courier Progress */}
                  <div className="mb-6 rounded-2xl bg-[#F3ECE1] p-4">
                    <div className="flex justify-between font-mono text-[11px] font-bold text-[#2B1810]">
                      <span>
                        {remaining > 0
                          ? `Add ₹${remaining} for complimentary delivery`
                          : 'Complimentary delivery unlocked!'}
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full rounded-full bg-[#0B4D2C] transition-all duration-500"
                        style={{ width: `${shippingProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Line Items with Customizations & Individual Add-On Prices */}
                  <ul className="space-y-4">
                    {items.map((item) => {
                      const unit = item.unitPrice ?? item.basePrice ?? 0;
                      return (
                        <li
                          key={item.key}
                          className="flex gap-4 rounded-2xl bg-white p-3.5 shadow-sm"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-20 w-20 shrink-0 rounded-xl object-cover"
                          />
                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-anton text-lg text-[#2B1810] uppercase">
                                  {item.name}
                                </h4>
                                <p className="font-mono text-[10px] font-semibold text-[#5C4336]">
                                  Base ₹{item.basePrice} · {item.weight}
                                </p>
                              </div>
                              <button
                                onClick={() => removeFromCart(item.key)}
                                aria-label={`Remove ${item.name}`}
                                className="text-[#5C4336] transition-colors hover:text-[#DF6C6C]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            {/* Individual Add-On Breakdown */}
                            {item.addOns && item.addOns.length > 0 && (
                              <div className="mt-2 space-y-0.5 rounded-xl bg-[#FAF6F0] px-2.5 py-1.5">
                                {item.addOns.map((addon) => (
                                  <div
                                    key={addon.id}
                                    className="flex items-center justify-between font-mono text-[10px] text-[#5C4336]"
                                  >
                                    <span>+ {addon.name}</span>
                                    <span className="font-semibold text-[#0B4D2C]">
                                      {addon.price === 0 ? 'Free' : `+₹${addon.price}`}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center rounded-full bg-[#F3ECE1]">
                                <button
                                  onClick={() => updateQuantity(item.key, -1)}
                                  aria-label="Decrease quantity"
                                  className="px-2.5 py-1 text-[#2B1810] hover:text-[#0B4D2C]"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-6 text-center font-mono text-xs font-bold text-[#2B1810]">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.key, 1)}
                                  aria-label="Increase quantity"
                                  className="px-2.5 py-1 text-[#2B1810] hover:text-[#0B4D2C]"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="font-mono text-sm font-bold text-[#0B4D2C]">
                                ₹{unit * item.quantity}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : (
                <form
                  id="checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="space-y-4"
                >
                  <div>
                    <label className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C4336] uppercase">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={customer.name}
                      onChange={(e) =>
                        setCustomer({ ...customer, name: e.target.value })
                      }
                      placeholder="Aarav Sharma"
                      className="mt-1.5 w-full rounded-xl border border-[#2B1810]/15 bg-white px-4 py-3 text-sm text-[#2B1810] outline-none focus:border-[#0B4D2C]"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C4336] uppercase">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={customer.email}
                      onChange={(e) =>
                        setCustomer({ ...customer, email: e.target.value })
                      }
                      placeholder="aarav@coffeeandco.in"
                      className="mt-1.5 w-full rounded-xl border border-[#2B1810]/15 bg-white px-4 py-3 text-sm text-[#2B1810] outline-none focus:border-[#0B4D2C]"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C4336] uppercase">
                      Delivery Address
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={customer.address}
                      onChange={(e) =>
                        setCustomer({ ...customer, address: e.target.value })
                      }
                      placeholder="12 Indiranagar 100ft Rd, Bengaluru"
                      className="mt-1.5 w-full rounded-xl border border-[#2B1810]/15 bg-white px-4 py-3 text-sm text-[#2B1810] outline-none focus:border-[#0B4D2C]"
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && view !== 'success' && (
              <div className="border-t border-[#2B1810]/10 bg-white p-6">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-[#5C4336]">
                    <span>Subtotal</span>
                    <span className="font-mono font-semibold text-[#2B1810]">
                      ₹{subtotal}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5C4336]">
                    <span>Delivery Fee</span>
                    <span className="font-mono font-semibold text-[#0B4D2C]">
                      {shippingCost === 0 ? 'Complimentary' : `₹${shippingCost}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#2B1810]/10 pt-2.5 text-sm font-bold text-[#2B1810]">
                    <span>Total</span>
                    <span className="font-mono text-base text-[#0B4D2C]">
                      ₹{subtotal + shippingCost}
                    </span>
                  </div>
                </div>

                {view === 'cart' ? (
                  <button
                    onClick={() => setView('checkout')}
                    className="mt-5 w-full rounded-full bg-[#0B4D2C] py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase transition-all hover:bg-[#083820]"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="mt-5 w-full rounded-full bg-[#0B4D2C] py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase transition-all hover:bg-[#083820]"
                  >
                    Complete Order · ₹{subtotal + shippingCost}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
