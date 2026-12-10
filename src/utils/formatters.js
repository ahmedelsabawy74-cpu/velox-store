export function formatPriceEGP(amount) {
  return `EGP ${new Intl.NumberFormat('en-EG', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function capitalizeLabel(value) {
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function getColorHex(colorName) {
  const map = {
    olive: '#606B45',
    turquoise: '#4C9690',
    burgundy: '#722F42',
    'off-white': '#F3ECE1',
    beige: '#E8DFD1',
    cream: '#EAE0D0',
    charcoal: '#4A3B3E',
    sage: '#7A8762',
  };
  return map[String(colorName || '').trim().toLowerCase()] || '#8B7973';
}
