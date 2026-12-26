import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('coffee_co_cart_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('coffee_co_cart_v2', JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  // Preserves separate cart entries whenever add-ons differ!
  const addToCart = useCallback(
    (product, quantity = 1, selectedAddOns = []) => {
      const normalizedAddOns = Array.isArray(selectedAddOns)
        ? [...selectedAddOns].sort((a, b) => a.id.localeCompare(b.id))
        : [];
      const addOnKey = normalizedAddOns.map((a) => a.id).join('|');
      const key = `${product.id}__${addOnKey || 'standard'}`;
      const addOnsTotal = normalizedAddOns.reduce((sum, a) => sum + (a.price || 0), 0);
      const unitPrice = product.price + addOnsTotal;

      setItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            name: product.name,
            basePrice: product.price,
            addOns: normalizedAddOns,
            unitPrice,
            image: product.image,
            weight: product.weight,
            quantity,
          },
        ];
      });
      showToast(
        normalizedAddOns.length > 0
          ? `Added customized ${product.name}`
          : `Added ${product.name} to your bag`
      );
    },
    [showToast]
  );

  const updateQuantity = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + (item.unitPrice ?? item.basePrice ?? 0) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        selectedProduct,
        setSelectedProduct,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        toastMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
