import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  addItemToCart,
  calculateCartTotals,
  removeCartItem,
  updateCartItemQuantity,
} from '../utils/cartLogic';
import { useToast } from './ToastContext';

const CART_STORAGE_KEY = 'sera_atelier_cart_v1';

const CartContext = createContext(undefined);

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(readStoredCart);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items]);

  const addToCart = useCallback(
    (product, selectedSize, selectedColor, quantity = 1) => {
      const result = addItemToCart(items, product, selectedSize, selectedColor, quantity);
      if (result.addedQuantity === 0) {
        showToast(
          `Maximum available stock (${product.stock}) reached for ${product.name}.`,
          'warning'
        );
        return false;
      }
      setItems(result.items);
      if (result.cappedAtStock) {
        showToast(
          `Added ${result.addedQuantity} to bag — remaining stock limit reached.`,
          'warning'
        );
      } else {
        showToast(`${product.name} (${selectedSize}) added to your bag.`, 'success');
      }
      return true;
    },
    [items, showToast]
  );

  const updateQuantity = useCallback(
    (productId, selectedSize, selectedColor, quantity) => {
      const result = updateCartItemQuantity(
        items,
        productId,
        selectedSize,
        selectedColor,
        quantity
      );
      setItems(result.items);
      if (result.cappedAtStock) {
        showToast('Reached available stock limit for this item.', 'warning');
      }
    },
    [items, showToast]
  );

  const removeFromCart = useCallback(
    (productId, selectedSize, selectedColor) => {
      setItems((prev) => removeCartItem(prev, productId, selectedSize, selectedColor));
      showToast('Item removed from your bag.', 'info');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  const value = useMemo(
    () => ({
      items,
      ...totals,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, totals, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
