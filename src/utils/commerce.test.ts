import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, COUPONS, PRODUCTS } from '../data/catalog';
import {
  calculateCartTotals,
  computeCropTransform,
  filterAndSortProducts,
  FREE_DELIVERY_THRESHOLD,
  generateOrderId,
  getDiscountPercent,
  STANDARD_DELIVERY_FEE,
  validateCheckoutForm,
  validateCoupon,
} from './commerce';

test('catalog includes all 23 requested categories and excludes banned fresh items', () => {
  assert.equal(CATEGORIES.length, 23);
  const banned = /\b(fruits?|vegetables?|meat|chicken|fish|seafood)\b/i;

  for (const cat of CATEGORIES) {
    assert.equal(banned.test(cat.name), false, `Banned word in category: ${cat.name}`);
    assert.equal(banned.test(cat.description), false, `Banned word in category desc: ${cat.description}`);
    const hasProduct = PRODUCTS.some((p) => p.categoryId === cat.id);
    assert.equal(hasProduct, true, `Category ${cat.id} should have at least one product`);
  }

  for (const p of PRODUCTS) {
    assert.equal(banned.test(p.name), false, `Banned word in product name: ${p.name}`);
    assert.equal(banned.test(p.description), false, `Banned word in product desc: ${p.description}`);
    assert.ok(p.price > 0 && p.originalPrice >= p.price, `Valid prices required for ${p.id}`);
  }
});

test('getDiscountPercent calculates accurate rounded savings', () => {
  assert.equal(getDiscountPercent(200, 150), 25);
  assert.equal(getDiscountPercent(500, 500), 0);
  assert.equal(getDiscountPercent(0, 100), 0);
});

test('calculateCartTotals applies delivery fee under threshold and free delivery over threshold', () => {
  const lowCart = calculateCartTotals(
    [{ productId: 'lays-classic-salted', quantity: 2 }], // 2 * 230 = 460
    PRODUCTS,
    null
  );
  assert.equal(lowCart.itemCount, 2);
  assert.equal(lowCart.subtotal, 460);
  assert.equal(lowCart.deliveryFee, STANDARD_DELIVERY_FEE);
  assert.equal(lowCart.total, 460 + STANDARD_DELIVERY_FEE);
  assert.equal(lowCart.freeDeliveryRemaining, FREE_DELIVERY_THRESHOLD - 460);

  const highCart = calculateCartTotals(
    [{ productId: 'pampers-active-baby-diapers', quantity: 1 }], // 3190
    PRODUCTS,
    COUPONS[0] // FAMILY10 = 10%
  );
  assert.equal(highCart.subtotal, 3190);
  assert.equal(highCart.couponDiscount, 319);
  assert.equal(highCart.deliveryFee, 0);
  assert.equal(highCart.total, 3190 - 319);
});

test('validateCoupon enforces minimum subtotal and invalid code messaging', () => {
  const bad = validateCoupon('NOPE', 5000, COUPONS);
  assert.equal(bad.coupon, null);
  assert.ok(bad.error);

  const low = validateCoupon('FAMILY10', 800, COUPONS);
  assert.equal(low.coupon, null);
  assert.match(low.error || '', /1,500/);

  const good = validateCoupon('family10', 2000, COUPONS);
  assert.equal(good.coupon?.code, 'FAMILY10');
  assert.equal(good.error, null);
});

test('filterAndSortProducts handles category, search, availability, and price sort', () => {
  const snacks = filterAndSortProducts(PRODUCTS, {
    categoryId: 'snacks-chips',
    search: '',
    brands: [],
    minPrice: null,
    maxPrice: null,
    availability: 'all',
    sort: 'price_asc',
  });
  assert.ok(snacks.length >= 2);
  assert.ok(snacks[0].price <= snacks[1].price);

  const oreoSearch = filterAndSortProducts(PRODUCTS, {
    categoryId: 'all',
    search: 'oreo',
    brands: [],
    minPrice: null,
    maxPrice: null,
    availability: 'all',
    sort: 'popular',
  });
  assert.ok(oreoSearch.length >= 1);
  assert.ok(oreoSearch.every((p) => p.name.toLowerCase().includes('oreo')));

  const inStockOnly = filterAndSortProducts(PRODUCTS, {
    categoryId: 'mobile-accessories',
    search: '',
    brands: [],
    minPrice: null,
    maxPrice: null,
    availability: 'in_stock',
    sort: 'popular',
  });
  assert.ok(inStockOnly.every((p) => p.availability !== 'Out of Stock'));
});

test('validateCheckoutForm catches empty required fields and accepts valid input', () => {
  const emptyErrors = validateCheckoutForm({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    notes: '',
    paymentMethod: 'cod',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.address);
  assert.ok(emptyErrors.city);

  const validErrors = validateCheckoutForm({
    fullName: 'Sara Khan',
    phone: '0321-9876543',
    email: 'sara.khan@example.com',
    address: 'House 22, Block C, Gulberg III',
    city: 'Lahore',
    notes: '',
    paymentMethod: 'easypaisa',
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('computeCropTransform clamps translation within valid edge bounds', () => {
  const leftEdge = computeCropTransform(0.05, 0.5, 2.5);
  assert.equal(leftEdge.txPercent, 0);

  const rightEdge = computeCropTransform(0.95, 0.5, 2.5);
  assert.equal(rightEdge.txPercent, -150);

  const centered = computeCropTransform(0.5, 0.5, 2);
  assert.equal(centered.txPercent, -50);
  assert.equal(centered.tyPercent, -50);
});

test('generateOrderId produces formatted FM order number', () => {
  const id = generateOrderId(new Date('2026-12-23T00:00:00Z'), 0.1234);
  assert.match(id, /^FM-2026-\d{4}$/);
});
