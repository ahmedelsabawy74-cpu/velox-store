import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../common/SafeImage';
import './EditorialBanner.css';

export const EditorialBanner = () => {
  return (
    <section id="editorial-atelier" className="editorial-section" aria-labelledby="editorial-heading">
      <div className="container-shell editorial-grid">
        <div className="editorial-media">
          <SafeImage
            src="/src/assets/images/atelier_editorial_1796599430073.jpg"
            alt="Sera Atelier tailoring workshop displaying burgundy wool coat, turquoise silk blouse, and olive linen suiting"
            objectPosition="50% 45%"
          />
        </div>


      <div className="editorial-body">
        <span className="editorial-kicker">ABOUT VELOX</span>

        <h2 id="editorial-heading" className="editorial-heading">
          Made with Care, Designed for Everyone
        </h2>

        <p className="editorial-copy">
          At VELOX, we believe great style starts with great quality.
          We create comfortable and modern clothing using carefully
          selected fabrics and attention to every detail.
          From men and women to kids, our goal is to bring you
          quality, comfort, and style for every day.
        </p>

        <Link to="/collections" className="editorial-cta">
          <span>Discover Our Collection</span>
          <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
        </Link>
      </div>

      </div>
    </section>
  );
};
