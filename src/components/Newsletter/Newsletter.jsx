
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from 'react-icons/fa6';

import './Newsletter.css';

export const Newsletter = () => {
  return (
    <section className="newsletter-section">
      <div className="container-shell">
        <div className="newsletter-box">

          <h2 className="newsletter-logo">VELOX</h2>
          <span className="newsletter-tagline">FASHION WEAR</span>

          <div className="newsletter-social-links">

            <a
              href="https://www.facebook.com/veloxonline"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/veloxonlin?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://tiktok.com/@velox442"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <FaTiktok />
            </a>

            <a
              href="https://wa.me/201002152183"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};
