import React from 'react';
import { ProductListingView } from '../../components/common/ProductListingView';

export const Collections = () => {
  return (
    <ProductListingView
      kicker="Our Collections"
      title="Complete Collection"
      description="Explore every garment across our Men's, Women's, and Kids collections, featuring premium tracksuits crafted for comfort, quality, and timeless style."
      showCategoryFilter
    />
  );
};
