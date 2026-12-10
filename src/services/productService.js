import rawProducts from '../data/products.json';
import { filterAndSortProducts } from '../utils/catalogLogic';
import { API_CONFIG, apiRequest, resolveProductImageUrl } from './api';

function parseJsonOrArray(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return val
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}

export function normalizeProductRecord(raw) {
  const rawOldPrice = raw.oldPrice ?? raw.old_price;
  const parsedOldPrice =
    rawOldPrice !== null && rawOldPrice !== undefined && Number(rawOldPrice) > 0
      ? Number(rawOldPrice)
      : undefined;

  const images = parseJsonOrArray(raw.images).map(resolveProductImageUrl);

  return {
    id: Number(raw.id),
    name: String(raw.name || ''),
    description: String(raw.description || ''),
    price: Number(raw.price || 0),
    oldPrice: parsedOldPrice,
    category: String(raw.category || 'men').toLowerCase(),
    subcategory: String(raw.subcategory || ''),
    images,
    sizes: parseJsonOrArray(raw.sizes),
    colors: parseJsonOrArray(raw.colors),
    stock: Number(raw.stock ?? 0),
    isNew: Boolean(raw.isNew ?? raw.is_new ?? false),
    isFeatured: Boolean(raw.isFeatured ?? raw.is_featured ?? false),
    isActive:
      raw.isActive !== undefined
        ? Boolean(raw.isActive)
        : raw.is_active !== undefined
        ? Boolean(raw.is_active)
        : true,
    fabricCare: raw.fabricCare ?? raw.fabric_care,
    sku: raw.sku,
  };
}

function getLocalProducts() {
  return rawProducts.map(normalizeProductRecord);
}

export async function getProducts(filters = {}) {
  if (API_CONFIG.dataSource === 'php') {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'all') params.set('category', filters.category);
    if (filters.search) params.set('search', filters.search);
    if (filters.sortBy) params.set('sort', filters.sortBy);

    const query = params.toString();
    const endpoint = query
      ? `${API_CONFIG.endpoints.products}?${query}`
      : API_CONFIG.endpoints.products;

    const payload = await apiRequest(endpoint);
    const rawList = Array.isArray(payload) ? payload : payload.data || [];
    const normalized = rawList.map(normalizeProductRecord);
    const filtered = filterAndSortProducts(normalized, filters);

    return {
      success: true,
      data: filtered,
      total: filtered.length,
      source: 'php-api',
    };
  }

  const local = getLocalProducts();
  const filtered = filterAndSortProducts(local, filters);

  return {
    success: true,
    data: filtered,
    total: filtered.length,
    source: 'local-json',
  };
}

export async function getFeaturedProducts(limit = 6) {
  const response = await getProducts({ sortBy: 'featured' });
  const featured = response.data.filter((p) => p.isFeatured).slice(0, limit);
  return {
    ...response,
    data: featured,
    total: featured.length,
  };
}

export async function getProductById(id) {
  if (API_CONFIG.dataSource === 'php') {
    const payload = await apiRequest(API_CONFIG.endpoints.productById(id));
    const rawItem =
      payload && typeof payload === 'object' && 'data' in payload
        ? payload.data
        : payload;

    return {
      success: Boolean(rawItem),
      data: rawItem ? normalizeProductRecord(rawItem) : null,
      source: 'php-api',
    };
  }

  const local = getLocalProducts();
  const found = local.find((p) => p.id === id && p.isActive !== false) || null;

  return {
    success: Boolean(found),
    data: found,
    source: 'local-json',
    message: found ? undefined : 'Product not found.',
  };
}

export async function getRelatedProducts(product, limit = 3) {
  const response = await getProducts({ category: product.category });
  const sameCategory = response.data.filter((p) => p.id !== product.id);
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const allResponse = await getProducts();
  const others = allResponse.data.filter(
    (p) => p.id !== product.id && !sameCategory.some((sc) => sc.id === p.id)
  );
  return [...sameCategory, ...others].slice(0, limit);
}
