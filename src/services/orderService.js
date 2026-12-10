import { API_CONFIG, apiRequest } from './api';

function generateLocalPreviewRef() {
  const code = Math.floor(100000 + Math.random() * 900000);
  return `PREVIEW-${code}`;
}

export async function submitOrder(payload) {
  if (API_CONFIG.dataSource === 'php') {
    const response = await apiRequest(API_CONFIG.endpoints.orders, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return {
      ...response,
      persistedToBackend: true,
      source: 'php-api',
    };
  }

  return {
    success: true,
    orderReference: generateLocalPreviewRef(),
    persistedToBackend: false,
    source: 'local-preview',
    createdAt: new Date().toISOString(),
    summary: payload,
    message:
      'Local preview mode: your Cash on Delivery order summary has been prepared on the frontend. Connect your PHP API in src/services/api.js to persist orders to MySQL.',
  };
}
