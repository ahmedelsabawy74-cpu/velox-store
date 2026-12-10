import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../common/SafeImage';
import './CategoryCard.css';

export const CategoryCard = ({ title, subtitle, to, image, alt }) => {
  return (
    <Link to={to} className="category-card">
      <div className="category-card-media">
        <SafeImage src={image} alt={alt} objectPosition="50% 18%" />
      </div>
      <div className="category-card-scrim" aria-hidden="true" />
      <div className="category-card-overlay">
        <div>
          <h3 className="category-card-title">{title}</h3>
          {/* <p className="category-card-subtitle">{subtitle}</p> */}
        </div>
        <span className="category-card-arrow" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.6} />
        </span>
      </div>
    </Link>
  );
};
