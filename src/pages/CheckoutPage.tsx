import { useState } from 'react';
import {
  Banknote,
  Building2,
  CheckCircle2,
  PackageCheck,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { PAKISTAN_CITIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { CheckoutFormValues, Order, PaymentMethod } from '../types';
import { formatPKR, validateCheckoutForm } from '../utils/commerce';
import { StudioImage } from '../components/StudioImage';

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  title: string;
  desc: string;
  instructions: string;
  Icon: typeof Banknote;
}[] = [
  {
    id: 'cod',
    title: 'Cash on Delivery (COD)',
    desc: 'Pay in cash when your rider arrives.',
    instructions: 'Please keep exact change ready if possible for speedy doorstep handover.',
    Icon: Banknote,
  },
  {
    id: 'bank_transfer',
    title: 'Bank Transfer',
    desc: 'Direct online transfer via IBFT.',
    instructions: 'Meezan Bank · Family Mart Retail · Account #0214-0109283746 (share slip on WhatsApp).',
    Icon: Building2,
  },
  {
    id: 'easypaisa',
    title: 'Easypaisa',
    desc: 'Instant mobile wallet payment.',
    instructions: 'Send order total to Easypaisa Merchant #0345-8811220 and add reference ID in notes.',
    Icon: Smartphone,
  },
  {
    id: 'jazzcash',
    title: 'JazzCash',
    desc: 'Fast mobile account checkout.',
    instructions: 'Send order total to JazzCash Till #0301-7722990 and mention transaction ID in notes.',
    Icon: Wallet,
  },
];

export function CheckoutPage() {
  const {
    cart,
    cartTotals,
    coupon,
    location,
    user,
    getProductById,
    placeOrder,
    navigate,
  } = useStore();

  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [values, setValues] = useState<CheckoutFormValues>({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: user?.addresses[0]?.address || '',
    city: user?.addresses[0]?.city || location.city,
    notes: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormValues, string>>>({});

  const selectedPayment = PAYMENT_OPTIONS.find((p) => p.id === values.paymentMethod)!;

  const updateField = <K extends keyof CheckoutFormValues>(
    field: K,
    value: CheckoutFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateCheckoutForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    const order = placeOrder(values);
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="fm-page-enter mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="fm-card overflow-hidden p-6 sm:p-10">
          <div className="text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint-100 text-mint-700">
              <CheckCircle2 className="h-9 w-9" />
            </span>
            <p className="mt-4 text-xs font-semibold text-mint-700">Order Confirmed</p>
            <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Thank you, {confirmedOrder.customer.fullName.split(' ')[0]}!
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              Your order <strong className="text-ink">{confirmedOrder.id}</strong> has been received and is
              now being prepared for {confirmedOrder.etaText.toLowerCase()}.
            </p>
          </div>

          <div className="mt-8 grid gap-4 rounded-2xl bg-mint-50 p-5 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-ink-muted">Order Number</p>
              <p className="mt-0.5 font-display font-bold text-ink">{confirmedOrder.id}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">Payment Method</p>
              <p className="mt-0.5 font-semibold text-ink">
                {PAYMENT_OPTIONS.find((o) => o.id === confirmedOrder.paymentMethod)?.title}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">Delivery Address</p>
              <p className="mt-0.5 text-ink">
                {confirmedOrder.customer.address}, {confirmedOrder.customer.city}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">Total Paid / Payable</p>
              <p className="mt-0.5 font-display font-bold text-mint-800 tabular-nums">
                {formatPKR(confirmedOrder.total)}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-mint-100 pt-5">
            <h2 className="font-display text-sm font-semibold text-ink">Items Ordered</h2>
            {confirmedOrder.items.map((item) => (
              <div key={item.productId} className="flex items-center justify-between gap-3 text-sm">
                <div className="flex min-w-0 items-center gap-3">
                  <StudioImage crop={item.image} alt={item.name} className="h-11 w-11 rounded-xl shrink-0" />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{item.name}</p>
                    <p className="text-xs text-ink-muted tabular-nums">
                      {item.quantity} × {formatPKR(item.unitPrice)}
                    </p>
                  </div>
                </div>
                <span className="tabular-nums font-semibold text-ink shrink-0">
                  {formatPKR(item.lineTotal)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'track', orderId: confirmedOrder.id })}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white hover:bg-mint-800"
            >
              <PackageCheck className="h-4 w-4" />
              Track This Order
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="inline-flex h-11 items-center rounded-full bg-mint-50 px-6 text-sm font-semibold text-mint-800 hover:bg-mint-100"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="fm-page-enter mx-auto max-w-2xl px-4 py-12 text-center">
        <div className="fm-card px-6 py-14">
          <h1 className="font-display text-2xl font-bold text-ink">Nothing to checkout yet</h1>
          <p className="mt-2 text-sm text-ink-muted">Add items to your cart first to complete an order.</p>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="mt-5 h-11 rounded-full bg-ink px-7 text-sm font-semibold text-white"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fm-page-enter mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">Checkout</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Enter your delivery details and choose your preferred payment method
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-12">
        {/* Form Fields */}
        <div className="space-y-6 lg:col-span-7">
          <div className="fm-card p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-ink">Customer & Delivery Details</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="chk-name" className="block text-xs font-semibold text-ink">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="e.g. Ayesha Tariq"
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 bg-white px-4 text-sm text-ink focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200"
                />
                {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold text-ink">
                  Phone Number *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={values.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="0300-1234567"
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 bg-white px-4 text-sm text-ink focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200"
                />
                {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-xs font-semibold text-ink">
                  Email Address *
                </label>
                <input
                  id="chk-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 bg-white px-4 text-sm text-ink focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200"
                />
                {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-address" className="block text-xs font-semibold text-ink">
                  Delivery Address *
                </label>
                <input
                  id="chk-address"
                  type="text"
                  value={values.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="House / Flat #, Street, Sector or Block"
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 bg-white px-4 text-sm text-ink focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200"
                />
                {errors.address && <p className="mt-1 text-xs text-rose-600">{errors.address}</p>}
              </div>

              <div>
                <label htmlFor="chk-city" className="block text-xs font-semibold text-ink">
                  City *
                </label>
                <select
                  id="chk-city"
                  value={values.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 bg-white px-4 text-sm text-ink focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200"
                >
                  <option value="">Select City</option>
                  {PAKISTAN_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.city && <p className="mt-1 text-xs text-rose-600">{errors.city}</p>}
              </div>

              <div>
                <label htmlFor="chk-notes" className="block text-xs font-semibold text-ink">
                  Order Notes (Optional)
                </label>
                <input
                  id="chk-notes"
                  type="text"
                  value={values.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Gate code, landmark, etc."
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 bg-white px-4 text-sm text-ink focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="fm-card p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-ink">Payment Method</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PAYMENT_OPTIONS.map(({ id, title, desc, Icon }) => {
                const active = values.paymentMethod === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => updateField('paymentMethod', id)}
                    aria-pressed={active}
                    className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                      active
                        ? 'border-mint-600 bg-mint-50'
                        : 'border-mint-100 bg-white hover:border-mint-300'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        active ? 'bg-mint-600 text-white' : 'bg-mint-50 text-mint-800'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{title}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 rounded-2xl bg-mint-50 px-4 py-3 text-xs leading-relaxed text-mint-900">
              {selectedPayment.instructions}
            </p>
          </div>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5">
          <div className="fm-card p-5 sm:p-6 lg:sticky lg:top-32">
            <h2 className="font-display text-base font-bold text-ink">
              Order Summary ({cartTotals.itemCount})
            </h2>

            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => {
                const p = getProductById(item.productId);
                if (!p) return null;
                return (
                  <div key={item.productId} className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <StudioImage crop={p.image} alt={p.name} className="h-12 w-12 rounded-xl shrink-0" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">{p.name}</p>
                        <p className="text-xs text-ink-muted tabular-nums">
                          Qty {item.quantity} × {formatPKR(p.price)}
                        </p>
                      </div>
                    </div>
                    <span className="tabular-nums text-sm font-semibold text-ink shrink-0">
                      {formatPKR(p.price * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <dl className="mt-5 space-y-2 border-t border-mint-100 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-muted">Subtotal</dt>
                <dd className="tabular-nums font-semibold">{formatPKR(cartTotals.subtotal)}</dd>
              </div>
              {cartTotals.couponDiscount > 0 && (
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Coupon ({coupon?.code})</dt>
                  <dd className="tabular-nums font-semibold text-mint-700">
                    -{formatPKR(cartTotals.couponDiscount)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-ink-muted">Delivery</dt>
                <dd className="tabular-nums font-semibold">
                  {cartTotals.deliveryFee === 0 ? 'Free' : formatPKR(cartTotals.deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-mint-100 pt-3 text-base">
                <dt className="font-display font-bold text-ink">Total Payable</dt>
                <dd className="tabular-nums font-display font-bold text-ink">
                  {formatPKR(cartTotals.total)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              className="mt-6 h-12 w-full rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-mint-800"
            >
              Place Order · {formatPKR(cartTotals.total)}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}
