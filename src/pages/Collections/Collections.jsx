import React from 'react';
import { ProductListingView } from '../../components/common/ProductListingView';

export const Collections = () => {
  return (
    <ProductListingView
      kicker="Autumn / Winter 2026"
      title="Complete Atelier Collection"
      description="Explore every garment across our Men's, Women's, and Kids' houses—filter by size, palette, or price range."
      showCategoryFilter
    />
  );
};
