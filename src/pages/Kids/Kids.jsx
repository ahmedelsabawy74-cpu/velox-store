import React from 'react';
import { ProductListingView } from '../../components/common/ProductListingView';

export const Kids = () => {
  return (
    <ProductListingView
      kicker="Department · Childrenswear"
      title="Kids' Collection"
      description="Discover premium kids's suits crafted from high-quality fabrics, refined colors, and timeless designs."
      fixedCategory="kids"
    />
  );
};
