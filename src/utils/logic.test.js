import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addItemToCart,
  calculateCartTotals,
  FREE_SHIPPING_THRESHOLD_EGP,
  removeCartItem,
  STANDARD_SHIPPING_FEE_EGP,
  updateCartItemQuantity,
} from './cartLogic';
import { filterAndSortProducts, getDiscountPercentage } from './catalogLogic';
import { formatPriceEGP } from './formatters';
import { validateCheckoutForm, validateEmail } from './validation';

const sampleProducts = [
  {
    id: 1,
    name: 'Olive Overshirt',
    description: 'Egyptian cotton shirt.',
    price: 1500,
    oldPrice: 2000,
    category: 'men',
    subcategory: 'shirts',
    images: ['/img/1.jpg'],
    sizes: ['S', 'M', 'L'],
    colors: ['Olive', 'Charcoal'],
    stock: 3,
    isNew: true,
    isFeatured: true,
    isActive: true,
  },
  {
    id: 2,
    name: 'Burgundy Coat',
    description: 'Cashmere overcoat.',
    price: 5000,
    category: 'women',
    subcategory: 'coats',
    images: ['/img/2.jpg'],
    sizes: ['S', 'M'],
    colors: ['Burgundy'],
    stock: 10,
    isNew: false,
    isFeatured: true,
    isActive: true,
  },
  {
    id: 3,
    name: 'Archived Scarf',
    description: 'Inactive product.',
    price: 500,
    category: 'women',
    subcategory: 'accessories',
    images: ['/img/3.jpg'],
    sizes: ['One Size'],
    colors: ['Turquoise'],
    stock: 5,
    isNew: false,
    isFeatured: false,
    isActive: false,
  },
];

test('filterAndSortProducts excludes inactive items and filters by category, size, color, price, search', () => {
  const activeOnly = filterAndSortProducts(sampleProducts);
  assert.equal(activeOnly.length, 2);

  const women = filterAndSortProducts(sampleProducts, { category: 'women' });
  assert.equal(women.length, 1);
  assert.equal(women[0].id, 2);

  const bySizeAndColor = filterAndSortProducts(sampleProducts, {
    size: 'L',
    color: 'Olive',
  });
  assert.equal(bySizeAndColor.length, 1);
  assert.equal(bySizeAndColor[0].id, 1);

  const byPrice = filterAndSortProducts(sampleProducts, {
    minPrice: 2000,
    maxPrice: 6000,
  });
  assert.equal(byPrice.length, 1);
  assert.equal(byPrice[0].id, 2);

  const bySearch = filterAndSortProducts(sampleProducts, { search: 'overshirt' });
  assert.equal(bySearch.length, 1);
  assert.equal(bySearch[0].id, 1);

  const sortedDesc = filterAndSortProducts(sampleProducts, { sortBy: 'price-desc' });
  assert.deepEqual(
    sortedDesc.map((p) => p.id),
    [2, 1]
  );
});

test('getDiscountPercentage computes accurate integer discount', () => {
  assert.equal(getDiscountPercentage(1500, 2000), 25);
  assert.equal(getDiscountPercentage(2000, 2000), null);
  assert.equal(getDiscountPercentage(2000), null);
});

test('cartLogic enforces stock caps across variants and computes shipping threshold', () => {
  const shirt = sampleProducts[0];
  const cart = addItemToCart([], shirt, 'M', 'Olive', 2);
  assert.equal(cart.addedQuantity, 2);
  assert.equal(cart.cappedAtStock, false);

  const secondAdd = addItemToCart(cart.items, shirt, 'L', 'Charcoal', 2);
  assert.equal(secondAdd.addedQuantity, 1);
  assert.equal(secondAdd.cappedAtStock, true);

  const totalsFree = calculateCartTotals(secondAdd.items);
  assert.equal(totalsFree.itemCount, 3);
  assert.equal(totalsFree.subtotal, 4500);
  assert.equal(totalsFree.shippingFee, 0);
  assert.equal(totalsFree.total, 4500);

  const trimmed = removeCartItem(secondAdd.items, shirt.id, 'L', 'Charcoal');
  const updated = updateCartItemQuantity(trimmed, shirt.id, 'M', 'Olive', 1);
  assert.equal(updated.cappedAtStock, false);

  const totalsPaidShipping = calculateCartTotals(updated.items);
  assert.equal(totalsPaidShipping.subtotal, 1500);
  assert.equal(totalsPaidShipping.shippingFee, STANDARD_SHIPPING_FEE_EGP);
  assert.equal(totalsPaidShipping.total, 1500 + STANDARD_SHIPPING_FEE_EGP);
  assert.equal(
    totalsPaidShipping.amountToFreeShipping,
    FREE_SHIPPING_THRESHOLD_EGP - 1500
  );
});

test('validation helpers validate checkout form and newsletter emails', () => {
  assert.equal(validateEmail('client@seraatelier.com'), true);
  assert.equal(validateEmail('not-an-email'), false);

  const invalid = validateCheckoutForm({
    fullName: 'Al',
    phone: '123',
    email: 'bad',
    city: '',
    address: 'Short',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.city);
  assert.ok(invalid.address);

  const valid = validateCheckoutForm({
    fullName: 'Nour El-Din Hassan',
    phone: '01012345678',
    email: 'nour@example.com',
    city: 'Cairo',
    address: '14 Brazil Street, Zamalek, Apt 4',
    notes: 'Call upon arrival',
  });
  assert.deepEqual(valid, {});
});

test('formatPriceEGP formats currency cleanly', () => {
  assert.equal(formatPriceEGP(2450), 'EGP 2,450');
});
