import React, { useEffect, useState } from 'react';
import { Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProductGrid } from '../../components/ProductGrid/ProductGrid';
import { QuickViewModal } from '../../components/QuickViewModal/QuickViewModal';
import { SafeImage } from '../../components/common/SafeImage';
import { ProductGridSkeleton, StateFeedback } from '../../components/common/StateFeedback';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { getProductById, getRelatedProducts } from '../../services/productService';
import { getDiscountPercentage } from '../../utils/catalogLogic';
import { capitalizeLabel, formatPriceEGP, getColorHex } from '../../utils/formatters';
import './ProductDetails.css';

export const ProductDetails = () => {
  const { id } = useParams();
  const productId = Number(id);

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    if (!Number.isFinite(productId) || productId <= 0) {
      setProduct(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setActiveImageIdx(0);
    setSelectedSize('');
    setQuantity(1);
    setSizeError(null);

    getProductById(productId)
      .then(async (res) => {
        if (cancelled) return;
        setProduct(res.data);
        if (res.data) {
          setSelectedColor(res.data.colors[0] || 'Standard');
          setSelectedSize(res.data.sizes.length === 0 ? 'One Size' : '');
          const rel = await getRelatedProducts(res.data, 3);
          if (!cancelled) setRelated(rel);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load garment.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [productId]);

  if (loading) {
    return (
      <div className="container-shell pdp-section">
        <ProductGridSkeleton count={3} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-shell pdp-section">
        <StateFeedback
          variant="error"
          title="Unable to Load Garment"
          description={error}
        />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-shell pdp-section">
        <StateFeedback
          variant="empty"
          title="Piece Not Found"
          description="This garment may have been archived or moved to another seasonal collection."
          actionLabel="Browse Collections"
          onAction={() => {
            window.location.assign('/collections');
          }}
        />
      </div>
    );
  }

  const discount = getDiscountPercentage(product.price, product.oldPrice);
  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock <= 0;

  const handleAddToBag = () => {
    if (outOfStock) return;
    if (product.sizes.length > 0 && !selectedSize) {
      setSizeError('Please select a size before adding to your bag.');
      return;
    }
    setSizeError(null);
    addToCart(
      product,
      selectedSize || 'One Size',
      selectedColor || 'Standard',
      quantity
    );
  };

  return (
    <div className="container-shell pdp-section">
      <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/${product.category}`}>{capitalizeLabel(product.category)}</Link>
        <span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="pdp-layout">
        <div className="pdp-gallery">
          <div className="pdp-main-image">
            <SafeImage
              src={product.images[activeImageIdx] || product.images[0]}
              alt={product.name}
              loading="eager"
              objectPosition="50% 20%"
            />
          </div>

          {product.images.length > 1 && (
            <div className="pdp-thumbnails" role="list" aria-label="Product views">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  className={`pdp-thumb-btn ${
                    activeImageIdx === idx ? 'pdp-thumb-btn--active' : ''
                  }`}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  onClick={() => setActiveImageIdx(idx)}
                >
                  <SafeImage src={img} alt={`${product.name} preview ${idx + 1}`} objectPosition="50% 20%" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <span className="pdp-kicker">
            {capitalizeLabel(product.category)} · {capitalizeLabel(product.subcategory)}
          </span>
          <h1 className="pdp-title">{product.name}</h1>

          <div className="pdp-price-row">
            <span className="pdp-price">{formatPriceEGP(product.price)}</span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="pdp-old-price">{formatPriceEGP(product.oldPrice)}</span>
            )}
            {discount !== null && (
              <span className="pdp-discount-note">Save {discount}%</span>
            )}
          </div>

          <p className="pdp-description">{product.description}</p>

          <p className={`pdp-stock-line ${outOfStock ? 'pdp-stock-line--out' : ''}`}>
            {outOfStock
              ? 'Currently out of stock'
              : product.stock <= 5
              ? `Limited availability — ${product.stock} pieces left`
              : `In stock — ${product.stock} pieces ready for dispatch`}
          </p>

          {product.sizes.length > 0 && (
            <div className="pdp-option-block">
              <span className="pdp-option-label">
                Select Size {selectedSize ? `· ${selectedSize}` : '· Required'}
              </span>
              <div className="pdp-size-grid">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`pdp-size-btn ${
                      selectedSize === size ? 'pdp-size-btn--active' : ''
                    }`}
                    aria-pressed={selectedSize === size}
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
                <p className="pdp-size-error" role="alert">
                  {sizeError}
                </p>
              )}
            </div>
          )}

          {product.colors.length > 0 && (
            <div className="pdp-option-block">
              <span className="pdp-option-label">Color · {selectedColor}</span>
              <div className="pdp-color-list">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`pdp-color-btn ${
                      selectedColor === color ? 'pdp-color-btn--active' : ''
                    }`}
                    aria-pressed={selectedColor === color}
                    onClick={() => setSelectedColor(color)}
                  >
                    <span
                      className="pdp-color-dot"
                      style={{ backgroundColor: getColorHex(color) }}
                      aria-hidden="true"
                    />
                    <span>{color}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pdp-purchase-row">
            <div className="pdp-qty-stepper" aria-label="Quantity selector">
              <button
                type="button"
                className="pdp-qty-btn"
                aria-label="Decrease quantity"
                disabled={quantity <= 1 || outOfStock}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Minus size={15} aria-hidden="true" />
              </button>
              <span className="pdp-qty-value" data-testid="pdp-quantity">
                {quantity}
              </span>
              <button
                type="button"
                className="pdp-qty-btn"
                aria-label="Increase quantity"
                disabled={quantity >= product.stock || outOfStock}
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              >
                <Plus size={15} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              className="pdp-add-btn"
              disabled={outOfStock}
              onClick={handleAddToBag}
            >
              <ShoppingBag size={17} strokeWidth={1.6} aria-hidden="true" />
              <span>{outOfStock ? 'Out of Stock' : 'Add to Shopping Bag'}</span>
            </button>

            <button
              type="button"
              className={`pdp-wishlist-btn ${wishlisted ? 'pdp-wishlist-btn--active' : ''}`}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={wishlisted}
              onClick={() => toggleWishlist(product)}
            >
              <Heart
                size={18}
                strokeWidth={1.6}
                fill={wishlisted ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="pdp-details-meta">
            {product.fabricCare && <p>{product.fabricCare}</p>}
            {product.sku && <p>Reference: {product.sku}</p>}
            <p>Complimentary delivery on orders over EGP 3,000 · Cash on Delivery available</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="pdp-related" aria-labelledby="related-heading">
          <h2 id="related-heading" className="pdp-related-title">
            Complementary Pieces
          </h2>
          <ProductGrid
            products={related}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        </section>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
