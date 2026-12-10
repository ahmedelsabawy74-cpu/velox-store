const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};

export const API_CONFIG = {
  dataSource: env.VITE_DATA_SOURCE === 'php' ? 'php' : 'json',
  baseUrl: env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  assetBaseUrl: env.VITE_ASSET_BASE_URL || '',
  timeoutMs: 10000,
  endpoints: {
    products: '/products.php',
    productById: (id) => `/products.php?id=${encodeURIComponent(String(id))}`,
    orders: '/orders.php',
  },
};

export function resolveProductImageUrl(imagePath) {
  if (!imagePath) return '';
  if (
    imagePath.startsWith('http://') ||
    imagePath.startsWith('https://') ||
    imagePath.startsWith('/src/') ||
    imagePath.startsWith('data:')
  ) {
    return imagePath;
  }
  if (API_CONFIG.dataSource === 'php' && API_CONFIG.assetBaseUrl) {
    const base = API_CONFIG.assetBaseUrl.replace(/\/+$/, '');
    const path = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return `${base}${path}`;
  }
  return imagePath;
}

export async function apiRequest(endpoint, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  const url = `${API_CONFIG.baseUrl.replace(/\/+$/, '')}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(options.headers || {}),
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed (${response.status} ${response.statusText})`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
