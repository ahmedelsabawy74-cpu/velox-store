
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useProducts } from '../../hooks/useProducts';
import { ProductGrid } from '../ProductGrid/ProductGrid';
import { QuickViewModal } from '../QuickViewModal/QuickViewModal';
import { ProductGridSkeleton, StateFeedback } from './StateFeedback';

import './ProductListingView.css';

export const ProductListingView = ({
  title,
  kicker,
  description,
  fixedCategory,
}) => {
  const {
    products,
    loading,
    error,
    refetch,
  } = useProducts(
    fixedCategory ? { category: fixedCategory } : {}
  );

  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const navigate = useNavigate();

  return (
    <div>
      {/* Collection Banner */}
      <section className="listing-banner">
        <div className="container-shell">
          <span className="listing-banner-kicker">
            {kicker}
          </span>

          <h1 className="listing-banner-title">
            {title}
          </h1>

          <p className="listing-banner-desc">
            {description}
          </p>
        </div>
      </section>

      {/* Products Collection */}
      <section className="listing-workspace">
        <div className="container-shell">

          <div className="listing-count" data-testid="listing-count">
            {loading
              ? 'Loading collection...'
              : `${products.length} ${
                  products.length === 1 ? 'Piece' : 'Pieces'
                }`}
          </div>

          {loading ? (
            <ProductGridSkeleton count={6} />
          ) : error ? (
            <StateFeedback
              variant="error"
              title="Unable to Load Collection"
              description={error}
              actionLabel="Try Again"
              onAction={refetch}
            />
          ) : products.length === 0 ? (
            <StateFeedback
              variant="empty"
              title="No Products Available"
              description="There are currently no products in this collection."
              actionLabel="Explore Collection"
              onAction={() => navigate('/collections')}
            />
          ) : (
            <ProductGrid
              products={products}
              onQuickView={(product) => setQuickViewProduct(product)}
            />
          )}

        </div>
      </section>

      {/* Product Quick View */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
