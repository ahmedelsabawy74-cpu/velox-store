import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

export const NotFound = () => {
  return (
    <section className="notfound-page" aria-labelledby="notfound-heading">
      <span className="notfound-code">404 · Page Not Found</span>
      <h1 id="notfound-heading" className="notfound-title">
        This Salon Room Could Not Be Found
      </h1>
      <p className="notfound-desc">
        The garment or page you are looking for may have moved to a new seasonal archive.
      </p>
      <div className="notfound-actions">
        <Link to="/" className="notfound-btn-primary">
          Return Home
        </Link>
        <Link to="/collections" className="notfound-btn-secondary">
          Explore Collections
        </Link>
      </div>
    </section>
  );
};
