import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { capitalizeLabel, formatPriceEGP, getColorHex } from '../../utils/formatters';
import { SafeImage } from '../common/SafeImage';
import './QuickViewModal.css';

export const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [sizeError, setSizeError] = useState(null);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0] || 'Standard');
      setSizeError(null);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      setSizeError('Please select a size.');
      return;
    }
    const added = addToCart(
      product,
      selectedSize || 'One Size',
      selectedColor || 'Standard',
      1
    );
    if (added) onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="quickview-dialog">
        <button
          type="button"
          className="quickview-close"
          aria-label="Close quick view"
          onClick={onClose}
        >
          <X size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>

        <div className="quickview-media">
          <SafeImage src={product.images[0]} alt={product.name} objectPosition="50% 20%" />
        </div>

        <div className="quickview-body">
          <span className="quickview-category">
            {capitalizeLabel(product.category)} · {capitalizeLabel(product.subcategory)}
          </span>
          <h2 className="quickview-title">{product.name}</h2>

          <div className="quickview-price-row">
            <span className="quickview-price">{formatPriceEGP(product.price)}</span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="quickview-old-price">
                {formatPriceEGP(product.oldPrice)}
              </span>
            )}
          </div>

          <p className="quickview-desc">{product.description}</p>

          {product.sizes.length > 0 && (
            <div>
              <span className="quickview-group-label">Size</span>
              <div className="quickview-options">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`quickview-size-btn ${
                      selectedSize === size ? 'quickview-size-btn--active' : ''
                    }`}
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(null);
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p style={{ color: 'var(--color-burgundy)', fontSize: '0.8rem', marginTop: '0.35rem' }}>
                  {sizeError}
                </p>
              )}
            </div>
          )}

          {product.colors.length > 0 && (
            <div>
              <span className="quickview-group-label">Color: {selectedColor}</span>
              <div className="quickview-options">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`quickview-color-btn ${
                      selectedColor === color ? 'quickview-color-btn--active' : ''
                    }`}
                    onClick={() => setSelectedColor(color)}
                  >
                    <span
                      className="quickview-swatch"
                      style={{ backgroundColor: getColorHex(color) }}
                      aria-hidden="true"
                    />
                    <span>{color}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="quickview-actions">
            <button
              type="button"
              className="quickview-add-btn"
              disabled={product.stock <= 0}
              onClick={handleAdd}
            >
              {product.stock <= 0 ? 'Out of Stock' : 'Add to Shopping Bag'}
            </button>
            <Link
              to={`/product/${product.id}`}
              className="quickview-link"
              onClick={onClose}
            >
              View Full Garment Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
