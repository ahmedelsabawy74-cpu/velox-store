import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getProducts } from '../../services/productService';
import { capitalizeLabel, formatPriceEGP } from '../../utils/formatters';
import { SafeImage } from '../common/SafeImage';
import './SearchModal.css';

export const SearchModal = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    getProducts({ search: query })
      .then((res) => {
        if (!cancelled) {
          setResults(res.data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, query]);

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
      className="search-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search catalog"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="search-modal-panel">
        <div className="search-modal-header">
          <Search size={18} strokeWidth={1.6} aria-hidden="true" />
          <label htmlFor="global-search-input" className="sr-only">
            Search garments by name or category
          </label>
          <input
            id="global-search-input"
            type="search"
            autoFocus
            className="search-modal-input"
            placeholder="Search by garment name, fabric, or category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="search-modal-close"
            aria-label="Close search"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="search-modal-results">
          {loading ? (
            <p className="search-empty">Searching atelier catalog...</p>
          ) : results.length === 0 ? (
            <p className="search-empty">
              No pieces matched &ldquo;{query}&rdquo;. Try searching for shirt, coat, silk, or linen.
            </p>
          ) : (
            results.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="search-result-row"
                onClick={onClose}
              >
                <div className="search-result-thumb">
                  <SafeImage src={product.images[0]} alt={product.name} objectPosition="50% 20%" />
                </div>
                <div className="search-result-info">
                  <div className="search-result-title">{product.name}</div>
                  <div className="search-result-meta">
                    {capitalizeLabel(product.category)} · {capitalizeLabel(product.subcategory)}
                  </div>
                </div>
                <div className="search-result-price">{formatPriceEGP(product.price)}</div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
