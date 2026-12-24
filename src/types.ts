export type PageId =
  | 'home'
  | 'shop'
  | 'categories'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'account'
  | 'wishlist'
  | 'about'
  | 'contact'
  | 'track'
  | 'faq';

export type PaymentMethod = 'cod' | 'bank_transfer' | 'easypaisa' | 'jazzcash';

export interface ImageCrop {
  src: string;
  cx: number; // 0 to 1
  cy: number; // 0 to 1
  scale: number; // >= 1
  tone?: string; // subtle fallback bg color
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: ImageCrop;
  group: 'snacks' | 'beverages' | 'pantry' | 'care' | 'home';
}

export type AvailabilityStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type ProductCollection = 'best_seller' | 'popular' | 'new_arrival' | 'special_offer' | 'recommended';

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  categoryId: string;
  unit: string;
  originalPrice: number;
  price: number;
  availability: AvailabilityStatus;
  stockCount: number;
  rating: number;
  reviewCount: number;
  collections: ProductCollection[];
  image: ImageCrop;
  description: string;
  highlights: string[];
  origin?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Coupon {
  code: string;
  label: string;
  type: 'percent' | 'fixed';
  value: number;
  minSubtotal: number;
}

export interface DeliveryLocation {
  city: string;
  area: string;
  eta: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  createdAt: string;
  addresses: SavedAddress[];
}

export interface OrderItem {
  productId: string;
  name: string;
  brand: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  image: ImageCrop;
}

export interface Order {
  id: string;
  createdAt: string;
  status: 'Confirmed' | 'Packing' | 'Out for Delivery' | 'Delivered';
  customer: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    notes: string;
  };
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode: string | null;
  deliveryFee: number;
  total: number;
  etaText: string;
}

export interface ProductFilters {
  categoryId: string;
  search: string;
  brands: string[];
  minPrice: number | null;
  maxPrice: number | null;
  availability: 'all' | 'in_stock' | 'low_stock';
  sort: 'popular' | 'price_asc' | 'price_desc' | 'discount' | 'rating';
  collection?: ProductCollection | 'all';
}

export interface CheckoutFormValues {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  notes: string;
  paymentMethod: PaymentMethod;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'error';
}
