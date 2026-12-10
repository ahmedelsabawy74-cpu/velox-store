import React from 'react';
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from 'react-icons/fa6';

import { Link } from 'react-router-dom';
import './Footer.css';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container-shell">
        <div className="footer-grid">
          <div>
            <Link to="/" className="footer-brand">
              V E L O X
            </Link>
            <p className="footer-brand-desc">
              A contemporary luxury clothing house crafting minimalist garments in natural fibers, anchored in turquoise, burgundy, and warm beige.
            </p>

          <div className="footer-socials" aria-label="Social channels">

            <a
              href="https://www.facebook.com/veloxonline"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="VELOX on Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/veloxonlin?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="VELOX on Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://tiktok.com/@velox442"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="VELOX on TikTok"
            >
              <FaTiktok />
            </a>

            <a
              href="https://wa.me/20"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Contact VELOX on WhatsApp"
            >
              <FaWhatsapp />
            </a>

          </div>

          </div>

          <div>
            <h3 className="footer-col-title">Collections</h3>
            <ul className="footer-link-list">
              <li>
                <Link to="/men">Men&apos;s Clothing</Link>
              </li>
              <li>
                <Link to="/women">Women&apos;s Clothing</Link>
              </li>
              <li>
                <Link to="/kids">Kids&apos; Clothing</Link>
              </li>
              <li>
                <Link to="/collections">All Collection</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Client Care</h3>
            <ul className="footer-link-list">
              <li>
                <Link to="/cart">Shopping Bag</Link>
              </li>
              <li>
                <Link to="/wishlist">Saved Wishlist</Link>
              </li>
              <li>
                <Link to="/checkout">Checkout &amp; Delivery</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Shipping &amp; Payment</h3>
            <div className="footer-service-note">
              <p>Complimentary delivery across Egypt on all orders over EGP 3,000. Standard delivery EGP 95.</p>
              <p>14-day unworn garment exchange with original atelier tags.</p>
              <span className="footer-payment-badge">Cash on Delivery (COD)</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} Velox. All rights reserved.</p>
          <p>Cairo · Crafted in Natural Fibers</p>
        </div>
      </div>
    </footer>
  );
};
