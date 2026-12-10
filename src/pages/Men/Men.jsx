import React from 'react';
import { ProductListingView } from '../../components/common/ProductListingView';

export const Men = () => {
  return (
    <ProductListingView
      kicker="Department · Menswear"
      title="Men's Collection"
      description="Discover premium men's suits crafted from high-quality fabrics, refined colors, and timeless designs."
      fixedCategory="men"
    />
  );
};
