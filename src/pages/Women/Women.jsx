import React from 'react';
import { ProductListingView } from '../../components/common/ProductListingView';

export const Women = () => {
  return (
    <ProductListingView
      kicker="Department · Womenswear"
      title="Women's Collection"
      description="Fluid mulberry silk dresses, tailored burgundy cashmere overcoats, and washed turquoise atelier blouses."
      fixedCategory="women"
    />
  );
};
