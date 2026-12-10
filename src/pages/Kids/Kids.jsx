import React from 'react';
import { ProductListingView } from '../../components/common/ProductListingView';

export const Kids = () => {
  return (
    <ProductListingView
      kicker="Department · Childrenswear"
      title="Kids' Collection"
      description="Soft organic cotton knitwear and stonewashed Belgian linen essentials designed for natural comfort and movement."
      fixedCategory="kids"
    />
  );
};
