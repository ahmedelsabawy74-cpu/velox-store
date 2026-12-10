import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useToast } from './ToastContext';

const WISHLIST_STORAGE_KEY = 'sera_atelier_wishlist_v1';

const WishlistContext = createContext(undefined);

function readStoredWishlist() {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'number') : [];
  } catch {
    return [];
  }
}

export const WishlistProvider = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState(readStoredWishlist);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage errors
    }
  }, [wishlistIds]);

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback(
    (product) => {
      const exists = wishlistIds.includes(product.id);
      if (exists) {
        setWishlistIds((prev) => prev.filter((id) => id !== product.id));
        showToast(`${product.name} removed from wishlist.`, 'info');
      } else {
        setWishlistIds((prev) => [...prev, product.id]);
        showToast(`${product.name} saved to wishlist.`, 'success');
      }
    },
    [wishlistIds, showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
  }, []);

  const value = useMemo(
    () => ({
      wishlistIds,
      isWishlisted,
      toggleWishlist,
      clearWishlist,
    }),
    [wishlistIds, isWishlisted, toggleWishlist, clearWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return ctx;
}
