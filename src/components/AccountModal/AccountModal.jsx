import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './AccountModal.css';

export const AccountModal = ({ open, onClose }) => {
  const { itemCount } = useCart();
  const { wishlistIds } = useWishlist();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="account-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Client account overview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="account-drawer">
        <div className="account-drawer-header">
          <h2 className="account-drawer-title">Client Atelier</h2>
          <button
            type="button"
            className="account-drawer-close"
            aria-label="Close account overview"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="account-card">
          <span className="account-card-label">Guest Experience</span>
          <p className="account-card-text">
            Shop directly with Cash on Delivery across Egypt—no account required. Your shopping bag and wishlist are saved automatically on this device.
          </p>
        </div>

        <div className="account-links">
          <Link to="/wishlist" className="account-link-btn" onClick={onClose}>
            <span>Saved Wishlist ({wishlistIds.length})</span>
            <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <Link to="/cart" className="account-link-btn" onClick={onClose}>
            <span>Shopping Bag ({itemCount})</span>
            <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <Link to="/checkout" className="account-link-btn" onClick={onClose}>
            <span>Proceed to COD Checkout</span>
            <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};
