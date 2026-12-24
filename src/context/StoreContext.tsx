import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { COUPONS, DELIVERY_LOCATIONS, PRODUCTS, SEEDED_DEMO_ORDER } from '../data/catalog';
import { localStorageAdapter } from '../services/storage';
import type {
  CartItem,
  CheckoutFormValues,
  Coupon,
  DeliveryLocation,
  Order,
  PageId,
  Product,
  ProductCollection,
  SavedAddress,
  ToastMessage,
  UserAccount,
} from '../types';
import {
  calculateCartTotals,
  type CartTotals,
  generateOrderId,
  simpleHash,
  validateCoupon,
} from '../utils/commerce';

export interface RouteState {
  page: PageId;
  productId?: string;
  categoryId?: string;
  search?: string;
  collection?: ProductCollection | 'all';
  orderId?: string;
}

function parseHashRoute(): RouteState {
  if (typeof window === 'undefined') return { page: 'home' };
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart || '');
  const segments = pathPart.split('/').filter(Boolean);

  if (segments.length === 0) return { page: 'home' };
  const first = segments[0];

  if (first === 'shop') {
    return {
      page: 'shop',
      categoryId: params.get('category') || 'all',
      search: params.get('search') || '',
      collection: (params.get('collection') as ProductCollection | 'all') || 'all',
    };
  }
  if (first === 'categories') return { page: 'categories' };
  if (first === 'product' && segments[1]) return { page: 'product', productId: segments[1] };
  if (first === 'cart') return { page: 'cart' };
  if (first === 'checkout') return { page: 'checkout' };
  if (first === 'account') return { page: 'account' };
  if (first === 'wishlist') return { page: 'wishlist' };
  if (first === 'about') return { page: 'about' };
  if (first === 'contact') return { page: 'contact' };
  if (first === 'track') return { page: 'track', orderId: params.get('order') || '' };
  if (first === 'faq') return { page: 'faq' };
  return { page: 'home' };
}

function buildHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'shop': {
      const params = new URLSearchParams();
      if (route.categoryId && route.categoryId !== 'all') params.set('category', route.categoryId);
      if (route.search) params.set('search', route.search);
      if (route.collection && route.collection !== 'all') params.set('collection', route.collection);
      const q = params.toString();
      return q ? `#/shop?${q}` : '#/shop';
    }
    case 'categories':
      return '#/categories';
    case 'product':
      return `#/product/${route.productId || PRODUCTS[0].id}`;
    case 'cart':
      return '#/cart';
    case 'checkout':
      return '#/checkout';
    case 'account':
      return '#/account';
    case 'wishlist':
      return '#/wishlist';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'track':
      return route.orderId ? `#/track?order=${encodeURIComponent(route.orderId)}` : '#/track';
    case 'faq':
      return '#/faq';
  }
}

interface StoreContextValue {
  route: RouteState;
  navigate: (next: RouteState) => void;
  cart: CartItem[];
  cartTotals: CartTotals;
  wishlist: string[];
  coupon: Coupon | null;
  location: DeliveryLocation;
  setLocation: (loc: DeliveryLocation) => void;
  isLocationModalOpen: boolean;
  setLocationModalOpen: (open: boolean) => void;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; error: string | null };
  removeCoupon: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  clearWishlist: () => void;
  moveAllWishlistToCart: () => void;
  orders: Order[];
  lastPlacedOrder: Order | null;
  placeOrder: (form: CheckoutFormValues) => Order;
  user: UserAccount | null;
  signUp: (payload: { fullName: string; email: string; phone: string; password: string }) => { ok: boolean; error?: string };
  signIn: (email: string, password: string) => { ok: boolean; error?: string };
  signOut: () => void;
  updateProfile: (payload: { fullName: string; phone: string }) => void;
  addAddress: (address: Omit<SavedAddress, 'id'>) => void;
  deleteAddress: (id: string) => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  notify: (message: string, tone?: ToastMessage['tone']) => void;
  getProductById: (id: string) => Product | undefined;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [cart, setCart] = useState<CartItem[]>(() => localStorageAdapter.getCart());
  const [wishlist, setWishlist] = useState<string[]>(() => localStorageAdapter.getWishlist());
  const [couponCode, setCouponCode] = useState<string | null>(() => localStorageAdapter.getCouponCode());
  const [location, setLocationState] = useState<DeliveryLocation>(
    () => localStorageAdapter.getLocation() || DELIVERY_LOCATIONS[0]
  );
  const [isLocationModalOpen, setLocationModalOpen] = useState(false);

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorageAdapter.getOrders();
    if (saved.some((o) => o.id === SEEDED_DEMO_ORDER.id)) return saved;
    return [SEEDED_DEMO_ORDER, ...saved];
  });
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  const [users, setUsers] = useState<UserAccount[]>(() => localStorageAdapter.getUsers());
  const [activeUserId, setActiveUserId] = useState<string | null>(() =>
    localStorageAdapter.getActiveUserId()
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const productMap = useMemo(() => new Map(PRODUCTS.map((p) => [p.id, p])), []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((message: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    localStorageAdapter.setCart(cart);
  }, [cart]);

  useEffect(() => {
    localStorageAdapter.setWishlist(wishlist);
  }, [wishlist]);

  useEffect(() => {
    localStorageAdapter.setCouponCode(couponCode);
  }, [couponCode]);

  useEffect(() => {
    localStorageAdapter.setLocation(location);
  }, [location]);

  useEffect(() => {
    localStorageAdapter.saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    localStorageAdapter.saveUsers(users);
  }, [users]);

  useEffect(() => {
    localStorageAdapter.setActiveUserId(activeUserId);
  }, [activeUserId]);

  const navigate = useCallback((next: RouteState) => {
    const hash = buildHash(next);
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const activeCoupon = useMemo<Coupon | null>(() => {
    if (!couponCode) return null;
    return COUPONS.find((c) => c.code.toUpperCase() === couponCode.toUpperCase()) || null;
  }, [couponCode]);

  const cartTotals = useMemo(
    () => calculateCartTotals(cart, PRODUCTS, activeCoupon),
    [cart, activeCoupon]
  );

  const setLocation = useCallback(
    (loc: DeliveryLocation) => {
      setLocationState(loc);
      setLocationModalOpen(false);
      notify(`Delivery location updated to ${loc.area}, ${loc.city}`, 'info');
    },
    [notify]
  );

  const addToCart = useCallback(
    (productId: string, quantity = 1) => {
      const product = productMap.get(productId);
      if (!product) return;
      if (product.availability === 'Out of Stock') {
        notify(`${product.name} is currently out of stock.`, 'error');
        return;
      }
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
              : item
          );
        }
        return [...prev, { productId, quantity: Math.min(20, Math.max(1, quantity)) }];
      });
      notify(`Added ${product.name} to cart`, 'success');
    },
    [productMap, notify]
  );

  const updateCartQty = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(20, quantity) } : item
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const product = productMap.get(productId);
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      if (product) notify(`Removed ${product.name} from cart`, 'info');
    },
    [productMap, notify]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode(null);
  }, []);

  const applyCoupon = useCallback(
    (code: string) => {
      const result = validateCoupon(code, cartTotals.subtotal, COUPONS);
      if (result.coupon) {
        setCouponCode(result.coupon.code);
        notify(`Coupon ${result.coupon.code} applied!`, 'success');
        return { ok: true, error: null };
      }
      return { ok: false, error: result.error };
    },
    [cartTotals.subtotal, notify]
  );

  const removeCoupon = useCallback(() => {
    setCouponCode(null);
    notify('Coupon removed', 'info');
  }, [notify]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = productMap.get(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) notify(`Removed ${product.name} from wishlist`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (product) notify(`Saved ${product.name} to wishlist`, 'success');
        return [productId, ...prev];
      });
    },
    [productMap, notify]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    notify('Wishlist cleared', 'info');
  }, [notify]);

  const moveAllWishlistToCart = useCallback(() => {
    let added = 0;
    const availableIds = wishlist.filter((id) => {
      const p = productMap.get(id);
      return p && p.availability !== 'Out of Stock';
    });
    if (availableIds.length === 0) {
      notify('No in-stock wishlist items to move.', 'info');
      return;
    }
    setCart((prev) => {
      const next = [...prev];
      for (const id of availableIds) {
        const idx = next.findIndex((i) => i.productId === id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: Math.min(20, next[idx].quantity + 1) };
        } else {
          next.push({ productId: id, quantity: 1 });
        }
        added += 1;
      }
      return next;
    });
    notify(`Moved ${added} item${added === 1 ? '' : 's'} to your cart`, 'success');
  }, [wishlist, productMap, notify]);

  const placeOrder = useCallback(
    (form: CheckoutFormValues): Order => {
      const orderItems = cart
        .map((item) => {
          const p = productMap.get(item.productId);
          if (!p) return null;
          return {
            productId: p.id,
            name: p.name,
            brand: p.brand,
            unit: p.unit,
            quantity: item.quantity,
            unitPrice: p.price,
            lineTotal: p.price * item.quantity,
            image: p.image,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const newOrder: Order = {
        id: generateOrderId(),
        createdAt: new Date().toISOString(),
        status: 'Confirmed',
        customer: {
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          notes: form.notes.trim(),
        },
        paymentMethod: form.paymentMethod,
        items: orderItems,
        subtotal: cartTotals.subtotal,
        discount: cartTotals.couponDiscount,
        couponCode: cartTotals.couponDiscount > 0 ? activeCoupon?.code || null : null,
        deliveryFee: cartTotals.deliveryFee,
        total: cartTotals.total,
        etaText: location.eta.replace('In ', 'Est. '),
      };

      setOrders((prev) => [newOrder, ...prev]);
      setLastPlacedOrder(newOrder);
      setCart([]);
      setCouponCode(null);
      notify(`Order ${newOrder.id} confirmed!`, 'success');
      return newOrder;
    },
    [cart, productMap, cartTotals, activeCoupon, location.eta, notify]
  );

  const user = useMemo(
    () => users.find((u) => u.id === activeUserId) || null,
    [users, activeUserId]
  );

  const signUp = useCallback(
    (payload: { fullName: string; email: string; phone: string; password: string }) => {
      const email = payload.email.trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === email)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const created: UserAccount = {
        id: `usr_${Date.now()}`,
        fullName: payload.fullName.trim(),
        email,
        phone: payload.phone.trim(),
        passwordHash: simpleHash(payload.password),
        createdAt: new Date().toISOString(),
        addresses: [],
      };
      setUsers((prev) => [created, ...prev]);
      setActiveUserId(created.id);
      notify(`Welcome to Family Mart, ${created.fullName}!`, 'success');
      return { ok: true };
    },
    [users, notify]
  );

  const signIn = useCallback(
    (emailInput: string, password: string) => {
      const email = emailInput.trim().toLowerCase();
      const found = users.find((u) => u.email.toLowerCase() === email);
      if (!found || found.passwordHash !== simpleHash(password)) {
        return { ok: false, error: 'Incorrect email or password.' };
      }
      setActiveUserId(found.id);
      notify(`Welcome back, ${found.fullName}!`, 'success');
      return { ok: true };
    },
    [users, notify]
  );

  const signOut = useCallback(() => {
    setActiveUserId(null);
    notify('You have been signed out.', 'info');
  }, [notify]);

  const updateProfile = useCallback(
    (payload: { fullName: string; phone: string }) => {
      if (!activeUserId) return;
      setUsers((prev) =>
        prev.map((u) =>
          u.id === activeUserId
            ? { ...u, fullName: payload.fullName.trim(), phone: payload.phone.trim() }
            : u
        )
      );
      notify('Profile updated.', 'success');
    },
    [activeUserId, notify]
  );

  const addAddress = useCallback(
    (address: Omit<SavedAddress, 'id'>) => {
      if (!activeUserId) return;
      const saved: SavedAddress = { ...address, id: `addr_${Date.now()}` };
      setUsers((prev) =>
        prev.map((u) =>
          u.id === activeUserId ? { ...u, addresses: [saved, ...u.addresses] } : u
        )
      );
      notify('Delivery address saved.', 'success');
    },
    [activeUserId, notify]
  );

  const deleteAddress = useCallback(
    (id: string) => {
      if (!activeUserId) return;
      setUsers((prev) =>
        prev.map((u) =>
          u.id === activeUserId
            ? { ...u, addresses: u.addresses.filter((a) => a.id !== id) }
            : u
        )
      );
      notify('Address removed.', 'info');
    },
    [activeUserId, notify]
  );

  const getProductById = useCallback((id: string) => productMap.get(id), [productMap]);

  const value: StoreContextValue = {
    route,
    navigate,
    cart,
    cartTotals,
    wishlist,
    coupon: activeCoupon,
    location,
    setLocation,
    isLocationModalOpen,
    setLocationModalOpen,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    toggleWishlist,
    isWishlisted,
    clearWishlist,
    moveAllWishlistToCart,
    orders,
    lastPlacedOrder,
    placeOrder,
    user,
    signUp,
    signIn,
    signOut,
    updateProfile,
    addAddress,
    deleteAddress,
    toasts,
    dismissToast,
    notify,
    getProductById,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
