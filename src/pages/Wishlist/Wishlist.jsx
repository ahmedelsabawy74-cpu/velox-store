import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductGrid } from '../../components/ProductGrid/ProductGrid';
import { QuickViewModal } from '../../components/QuickViewModal/QuickViewModal';
import { ProductGridSkeleton, StateFeedback } from '../../components/common/StateFeedback';
import { useWishlist } from '../../context/WishlistContext';
import { useProducts } from '../../hooks/useProducts';
import './Wishlist.css';

export const Wishlist = () => {
  const { wishlistIds, clearWishlist } = useWishlist();
  const { products, loading, error, refetch } = useProducts();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const navigate = useNavigate();

  const savedProducts = useMemo(
    () => products.filter((p) => wishlistIds.includes(p.id)),
    [products, wishlistIds]
  );

  return (
    <div className="container-shell wishlist-page">
      <div className="wishlist-header">
        <h1 className="wishlist-title">Saved Wishlist</h1>
        {savedProducts.length > 0 && (
          <button type="button" className="wishlist-clear-btn" onClick={clearWishlist}>
            Clear Saved Items
          </button>
        )}
      </div>

      {loading ? (
        <ProductGridSkeleton count={3} />
      ) : error ? (
        <StateFeedback
          variant="error"
          title="Unable to Load Wishlist"
          description={error}
          actionLabel="Retry"
          onAction={refetch}
        />
      ) : savedProducts.length === 0 ? (
        <StateFeedback
          variant="empty"
          title="Your Wishlist is Empty"
          description="Select the heart icon on any piece to save garments for your next seasonal wardrobe edit."
          actionLabel="Explore Collection"
          onAction={() => navigate('/collections')}
        />
      ) : (
        <ProductGrid
          products={savedProducts}
          onQuickView={(p) => setQuickViewProduct(p)}
        />
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
