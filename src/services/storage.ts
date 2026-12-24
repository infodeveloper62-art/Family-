import type { CartItem, DeliveryLocation, Order, UserAccount } from '../types';

/**
 * Storage adapter interface structured so localStorage can be replaced
 * with Firebase Firestore / Supabase repositories without changing UI code.
 */
export interface StorageAdapter {
  getCart(): CartItem[];
  setCart(items: CartItem[]): void;
  getWishlist(): string[];
  setWishlist(productIds: string[]): void;
  getCouponCode(): string | null;
  setCouponCode(code: string | null): void;
  getLocation(): DeliveryLocation | null;
  setLocation(location: DeliveryLocation): void;
  getOrders(): Order[];
  saveOrders(orders: Order[]): void;
  getUsers(): UserAccount[];
  saveUsers(users: UserAccount[]): void;
  getActiveUserId(): string | null;
  setActiveUserId(userId: string | null): void;
  getNewsletterEmails(): string[];
  saveNewsletterEmail(email: string): void;
}

const KEYS = {
  cart: 'fm_cart_v1',
  wishlist: 'fm_wishlist_v1',
  coupon: 'fm_coupon_v1',
  location: 'fm_location_v1',
  orders: 'fm_orders_v1',
  users: 'fm_users_v1',
  activeUser: 'fm_active_user_v1',
  newsletter: 'fm_newsletter_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export const localStorageAdapter: StorageAdapter = {
  getCart: () => readJson<CartItem[]>(KEYS.cart, []),
  setCart: (items) => writeJson(KEYS.cart, items),
  getWishlist: () => readJson<string[]>(KEYS.wishlist, []),
  setWishlist: (ids) => writeJson(KEYS.wishlist, ids),
  getCouponCode: () => readJson<string | null>(KEYS.coupon, null),
  setCouponCode: (code) => writeJson(KEYS.coupon, code),
  getLocation: () => readJson<DeliveryLocation | null>(KEYS.location, null),
  setLocation: (loc) => writeJson(KEYS.location, loc),
  getOrders: () => readJson<Order[]>(KEYS.orders, []),
  saveOrders: (orders) => writeJson(KEYS.orders, orders),
  getUsers: () => readJson<UserAccount[]>(KEYS.users, []),
  saveUsers: (users) => writeJson(KEYS.users, users),
  getActiveUserId: () => readJson<string | null>(KEYS.activeUser, null),
  setActiveUserId: (id) => writeJson(KEYS.activeUser, id),
  getNewsletterEmails: () => readJson<string[]>(KEYS.newsletter, []),
  saveNewsletterEmail: (email) => {
    const existing = readJson<string[]>(KEYS.newsletter, []);
    const normalized = email.trim().toLowerCase();
    if (!existing.includes(normalized)) {
      writeJson(KEYS.newsletter, [...existing, normalized]);
    }
  },
};
