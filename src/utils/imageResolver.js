
// Load all images inside src/assets/images
const imageAssets = import.meta.glob(
  '/src/assets/images/**/*',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

// Convert old JSON image paths to Vite production URLs
export const resolveImageSrc = (src) => {
  if (!src || typeof src !== 'string') return '';

  // Keep external and already generated URLs unchanged
  if (/^(https?:|data:|blob:)/i.test(src)) {
    return src;
  }

  // Find the image inside Vite assets
  const imageUrl = imageAssets[src];

  return imageUrl || src;
};
