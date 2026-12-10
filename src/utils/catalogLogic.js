export function filterAndSortProducts(products, filters = {}) {
  const activeProducts = products.filter((p) => p.isActive !== false);

  const filtered = activeProducts.filter((product) => {
    if (filters.category && filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }

    if (
      filters.subcategory &&
      filters.subcategory !== 'all' &&
      product.subcategory.toLowerCase() !== filters.subcategory.toLowerCase()
    ) {
      return false;
    }

    if (filters.size && filters.size !== 'all' && !product.sizes.includes(filters.size)) {
      return false;
    }

    if (
      filters.color &&
      filters.color !== 'all' &&
      !product.colors.some((c) => c.toLowerCase() === filters.color?.toLowerCase())
    ) {
      return false;
    }

    if (typeof filters.minPrice === 'number' && product.price < filters.minPrice) {
      return false;
    }

    if (typeof filters.maxPrice === 'number' && product.price > filters.maxPrice) {
      return false;
    }

    if (filters.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      const matchesName = product.name.toLowerCase().includes(q);
      const matchesSub = product.subcategory.toLowerCase().includes(q);
      const matchesCategory = product.category.toLowerCase().includes(q);
      const matchesDesc = product.description.toLowerCase().includes(q);
      if (!matchesName && !matchesSub && !matchesCategory && !matchesDesc) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.id - b.id);
      break;
  }

  return sorted;
}

export function extractCatalogFacets(products) {
  const sizesSet = new Set();
  const colorsSet = new Set();
  const subcategoriesSet = new Set();
  let minPrice = Infinity;
  let maxPrice = 0;

  for (const product of products) {
    if (product.isActive === false) continue;
    product.sizes.forEach((s) => sizesSet.add(s));
    product.colors.forEach((c) => colorsSet.add(c));
    if (product.subcategory) subcategoriesSet.add(product.subcategory);
    if (product.price < minPrice) minPrice = product.price;
    if (product.price > maxPrice) maxPrice = product.price;
  }

  return {
    sizes: Array.from(sizesSet),
    colors: Array.from(colorsSet),
    subcategories: Array.from(subcategoriesSet),
    minPrice: minPrice === Infinity ? 0 : minPrice,
    maxPrice: maxPrice === 0 ? 10000 : maxPrice,
  };
}

export function getDiscountPercentage(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
