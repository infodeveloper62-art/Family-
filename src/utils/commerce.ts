import type {
  CartItem,
  CheckoutFormValues,
  ContactFormValues,
  Coupon,
  Product,
  ProductFilters,
} from '../types';

export const FREE_DELIVERY_THRESHOLD = 2500;
export const STANDARD_DELIVERY_FEE = 180;

export function formatPKR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `PKR ${safe.toLocaleString('en-PK')}`;
}

export function getDiscountPercent(originalPrice: number, price: number): number {
  if (originalPrice <= 0 || price >= originalPrice) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function computeCropTransform(cx: number, cy: number, scale: number): {
  txPercent: number;
  tyPercent: number;
  scale: number;
} {
  const s = Math.max(1, scale);
  const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));
  const tx = clamp(0.5 - s * cx, 1 - s, 0);
  const ty = clamp(0.5 - s * cy, 1 - s, 0);
  return {
    txPercent: Number((tx * 100).toFixed(2)),
    tyPercent: Number((ty * 100).toFixed(2)),
    scale: s,
  };
}

export function validateCoupon(
  code: string,
  subtotal: number,
  coupons: Coupon[]
): { coupon: Coupon | null; error: string | null } {
  const normalized = code.trim().toUpperCase();
  if (!normalized) {
    return { coupon: null, error: 'Please enter a coupon code.' };
  }
  const match = coupons.find((c) => c.code.toUpperCase() === normalized);
  if (!match) {
    return { coupon: null, error: 'Invalid coupon code. Try FAMILY10, WELCOME200, or MINT15.' };
  }
  if (subtotal < match.minSubtotal) {
    return {
      coupon: null,
      error: `Minimum order of ${formatPKR(match.minSubtotal)} is required for ${match.code}.`,
    };
  }
  return { coupon: match, error: null };
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  originalSubtotal: number;
  productSavings: number;
  couponDiscount: number;
  deliveryFee: number;
  freeDeliveryRemaining: number;
  total: number;
}

export function calculateCartTotals(
  items: CartItem[],
  products: Product[],
  coupon: Coupon | null
): CartTotals {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let itemCount = 0;
  let subtotal = 0;
  let originalSubtotal = 0;

  for (const item of items) {
    if (item.quantity <= 0) continue;
    const product = productMap.get(item.productId);
    if (!product) continue;
    itemCount += item.quantity;
    subtotal += product.price * item.quantity;
    originalSubtotal += product.originalPrice * item.quantity;
  }

  let couponDiscount = 0;
  if (coupon && subtotal >= coupon.minSubtotal) {
    couponDiscount =
      coupon.type === 'percent'
        ? Math.round((subtotal * coupon.value) / 100)
        : Math.min(subtotal, coupon.value);
  }

  const discountedSubtotal = Math.max(0, subtotal - couponDiscount);
  const deliveryFee =
    itemCount === 0 || discountedSubtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const freeDeliveryRemaining =
    itemCount === 0 ? FREE_DELIVERY_THRESHOLD : Math.max(0, FREE_DELIVERY_THRESHOLD - discountedSubtotal);

  return {
    itemCount,
    subtotal,
    originalSubtotal,
    productSavings: Math.max(0, originalSubtotal - subtotal),
    couponDiscount,
    deliveryFee,
    freeDeliveryRemaining,
    total: discountedSubtotal + deliveryFee,
  };
}

export function filterAndSortProducts(
  products: Product[],
  filters: ProductFilters
): Product[] {
  const q = filters.search.trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (filters.categoryId && filters.categoryId !== 'all' && p.categoryId !== filters.categoryId) {
      return false;
    }
    if (
      filters.collection &&
      filters.collection !== 'all' &&
      !p.collections.includes(filters.collection)
    ) {
      return false;
    }
    if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) {
      return false;
    }
    if (filters.minPrice !== null && p.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== null && p.price > filters.maxPrice) {
      return false;
    }
    if (filters.availability === 'in_stock' && p.availability === 'Out of Stock') {
      return false;
    }
    if (filters.availability === 'low_stock' && p.availability !== 'Low Stock') {
      return false;
    }
    if (q) {
      const hay = `${p.name} ${p.brand} ${p.unit} ${p.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case 'price_asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'discount':
      sorted.sort(
        (a, b) =>
          getDiscountPercent(b.originalPrice, b.price) -
          getDiscountPercent(a.originalPrice, a.price)
      );
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'popular':
    default:
      sorted.sort((a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating);
      break;
  }

  return sorted;
}

export function validateCheckoutForm(
  values: CheckoutFormValues
): Partial<Record<keyof CheckoutFormValues, string>> {
  const errors: Partial<Record<keyof CheckoutFormValues, string>> = {};
  if (values.fullName.trim().length < 3) {
    errors.fullName = 'Please enter your full name (at least 3 characters).';
  }
  const phoneDigits = values.phone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.phone = 'Enter a valid Pakistani phone number (e.g. 0300-1234567).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.address.trim().length < 8) {
    errors.address = 'Please enter your complete street address and house number.';
  }
  if (!values.city.trim()) {
    errors.city = 'Please select your city.';
  }
  return errors;
}

export function validateContactForm(
  values: ContactFormValues
): Partial<Record<keyof ContactFormValues, string>> {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters in your message.';
  }
  return errors;
}

export function generateOrderId(now = new Date(), randomSeed = Math.random()): string {
  const year = now.getFullYear();
  const suffix = String(1000 + Math.floor(randomSeed * 9000));
  return `FM-${year}-${suffix}`;
}

export function simpleHash(input: string): string {
  let hash = 5381;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 33) ^ input.charCodeAt(i);
  }
  return `h_${(hash >>> 0).toString(16)}`;
}
