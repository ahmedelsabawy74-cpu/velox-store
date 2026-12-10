import React from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { getDiscountPercentage } from '../../utils/catalogLogic';
import { capitalizeLabel, formatPriceEGP } from '../../utils/formatters';
import { SafeImage } from '../common/SafeImage';
import './ProductCard.css';

export const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercentage(product.price, product.oldPrice);
  const outOfStock = product.stock <= 0;

  const handleQuickAdd = () => {
    if (outOfStock) return;
    const defaultSize = product.sizes[0] || 'One Size';
    const defaultColor = product.colors[0] || 'Standard';
    addToCart(product, defaultSize, defaultColor, 1);
  };

  return (
    <article className="product-card" data-testid={`product-card-${product.id}`}>
      <div className="product-card-media-box">
        <Link
          to={`/product/${product.id}`}
          className="product-card-image-link"
          aria-label={`View ${product.name}`}
        >
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            objectPosition="50% 20%"
          />
        </Link>

        {discount !== null ? (
          <span className="product-card-tag">Sale · -{discount}%</span>
        ) : product.isNew ? (
          <span className="product-card-tag product-card-tag--new">New</span>
        ) : null}

        <button
          type="button"
          className={`product-card-wishlist-btn ${
            wishlisted ? 'product-card-wishlist-btn--active' : ''
          }`}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product)}
        >
          <Heart
            size={17}
            strokeWidth={1.6}
            fill={wishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>

        <div className="product-card-quick-actions">
          <button
            type="button"
            className="product-card-add-btn"
            disabled={outOfStock}
            onClick={handleQuickAdd}
          >
            <ShoppingBag size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>{outOfStock ? 'Out of Stock' : 'Add to Bag'}</span>
          </button>

          {onQuickView && (
            <button
              type="button"
              className="product-card-quickview-btn"
              aria-label={`Quick view ${product.name}`}
              onClick={() => onQuickView(product)}
            >
              <Eye size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="product-card-body">
        <span className="product-card-meta">
          {capitalizeLabel(product.category)} · {capitalizeLabel(product.subcategory)}
        </span>
        <h3 className="product-card-title">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="product-card-price-row">
          <span className="product-card-price">{formatPriceEGP(product.price)}</span>
          {product.oldPrice && product.oldPrice > product.price && (
            <span className="product-card-old-price">
              {formatPriceEGP(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
