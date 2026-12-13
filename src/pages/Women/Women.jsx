import React from 'react';
import { ProductListingView } from '../../components/common/ProductListingView';

export const Women = () => {
  return (
    <ProductListingView
      kicker="Department · Womenswear"
      title="Women's Collection"
      description="Discover premium women's suits crafted from high-quality fabrics, refined colors, and timeless designs."
      fixedCategory="women"
    />
  );
};
