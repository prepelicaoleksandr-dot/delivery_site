import { useState, useEffect, useMemo } from 'react';

const CART_STORAGE_KEY = 'smash_dash_cart';

const PROMO_CODES = {
  SMASH20: 0.2, // -20%
};

export function useCart() {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product) => {
    if (!product) return;
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  };

  const updateQuantity = (productId, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode('');
    setPromoError('');
  };

  const applyPromoCode = (rawCode) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      setPromoCode('');
      setPromoError('');
      return false;
    }

    if (PROMO_CODES[normalized]) {
      setPromoCode(normalized);
      setPromoError('');
      return true;
    }

    setPromoError('Неверный промокод. Попробуйте SMASH20');
    return false;
  };

  const removePromoCode = () => {
    setPromoCode('');
    setPromoError('');
  };

  const { totalCount, subtotal, discountAmount, total } = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const sub = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const rate = PROMO_CODES[promoCode] || 0;
    const discount = Math.round(sub * rate);
    return {
      totalCount: count,
      subtotal: sub,
      discountAmount: discount,
      total: Math.max(0, sub - discount),
    };
  }, [items, promoCode]);

  return {
    items,
    totalCount,
    subtotal,
    discountAmount,
    total,
    promoCode,
    promoError,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromoCode,
    removePromoCode,
  };
}
