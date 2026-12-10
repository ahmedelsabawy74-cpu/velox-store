import React, { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import veloxLogo from "../../assets/images/Velox Fashion Wear Logo.png";
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/men', label: 'Men' },
  { to: '/women', label: 'Women' },
  { to: '/kids', label: 'Kids' },
  { to: '/collections', label: 'Collections' },
];

export const Navbar = ({ onOpenSearch, onOpenAccount }) => {
  const { itemCount } = useCart();
  const { wishlistIds } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container-shell navbar-inner">
          <div className="navbar-left">
            <button
              type="button"
              className="navbar-mobile-toggle"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <Link to="/" className="navbar-brand">
              <img src={veloxLogo} alt="Velox Fashion Wear" style={{width:140}}/>
            </Link>
          </div>

          <nav className="navbar-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? 'navbar-link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className="navbar-icon-btn"
              aria-label="Search products"
              onClick={onOpenSearch}
            >
              <Search size={19} strokeWidth={1.6} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="navbar-icon-btn"
              aria-label="Account overview"
              onClick={onOpenAccount}
            >
              <User size={19} strokeWidth={1.6} aria-hidden="true" />
            </button>

            <Link
              to="/wishlist"
              className="navbar-icon-btn navbar-wishlist-desktop"
              aria-label={`Wishlist (${wishlistIds.length} saved)`}
            >
              <Heart size={19} strokeWidth={1.6} aria-hidden="true" />
              {wishlistIds.length > 0 && (
                <span className="sr-only">{wishlistIds.length} saved items</span>
              )}
            </Link>

            <Link
              to="/cart"
              className="navbar-icon-btn"
              aria-label={`Shopping bag (${itemCount} items)`}
            >
              <ShoppingBag size={19} strokeWidth={1.6} aria-hidden="true" />
              <span className="navbar-cart-count" data-testid="navbar-cart-count">
                {itemCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="mobile-nav-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
        >
          <div className="mobile-nav-drawer">
            <div>
              <div className="mobile-nav-header">
                <span className="navbar-brand">
                  <img src={veloxLogo} alt="Velox Fashion Wear" style={{width:120}}/>
                </span>
                <button
                  type="button"
                  className="navbar-icon-btn"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <X size={20} strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
              <nav className="mobile-nav-list" aria-label="Mobile links">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `mobile-nav-link ${isActive ? 'mobile-nav-link--active' : ''}`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
                <Link to="/wishlist" className="mobile-nav-link">
                  <span>Wishlist ({wishlistIds.length})</span>
                </Link>
                <Link to="/cart" className="mobile-nav-link">
                  <span>Shopping Bag ({itemCount})</span>
                </Link>
              </nav>
            </div>
            <div className="mobile-nav-footer">
              <span>Complimentary shipping over EGP 2,000</span>
              <span>Cash on Delivery nationwide</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
