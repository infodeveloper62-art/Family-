import { useState } from 'react';
import {
  ArrowRight,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { COUPONS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatPKR, FREE_DELIVERY_THRESHOLD } from '../utils/commerce';
import { StudioImage } from '../components/StudioImage';

export function CartPage() {
  const {
    cart,
    cartTotals,
    coupon,
    location,
    setLocationModalOpen,
    getProductById,
    updateCartQty,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    navigate,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (res.ok) {
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError(res.error || 'Could not apply coupon.');
    }
  };

  const progress = Math.min(
    100,
    Math.round(((FREE_DELIVERY_THRESHOLD - cartTotals.freeDeliveryRemaining) / FREE_DELIVERY_THRESHOLD) * 100)
  );

  if (cart.length === 0) {
    return (
      <div className="fm-page-enter mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="fm-card flex flex-col items-center px-6 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-100 text-mint-700">
            <ShoppingBag className="h-8 w-8" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-ink">Your cart is empty</h1>
          <p className="mt-2 max-w-md text-sm text-ink-muted">
            Add snacks, beverages, dairy, pantry staples, or household essentials to start your express order.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-white hover:bg-mint-800"
          >
            Start Shopping <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fm-page-enter mx-auto max-w-7xl px-3.5 py-4 sm:px-6 sm:py-6 lg:py-8">
      {/* Header matching reference Cart List layout */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-xl font-bold text-ink sm:text-3xl">Shopping Cart</h1>
            <p className="mt-0.5 text-xs text-ink-muted tabular-nums sm:mt-1 sm:text-sm">
              {cartTotals.itemCount} {cartTotals.itemCount === 1 ? 'item' : 'items'} in your basket
            </p>
          </div>
          {cart.length >= 2 && (
            <button
              type="button"
              onClick={() => navigate({ page: 'checkout' })}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-ink px-3.5 text-[11.5px] font-semibold text-white whitespace-nowrap active:scale-95 transition-transform sm:hidden"
            >
              Checkout · <span className="tabular-nums">{formatPKR(cartTotals.total)}</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setLocationModalOpen(true)}
          className="flex w-full items-center justify-between gap-2 rounded-2xl border border-mint-200/80 bg-white px-3.5 py-2.5 text-left text-xs font-semibold text-ink shadow-sm hover:bg-mint-50 sm:w-auto sm:rounded-full sm:px-4 sm:py-2"
        >
          <span className="flex min-w-0 items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-mint-700" />
            <span className="truncate">
              <span className="block text-[10px] font-medium text-ink-muted sm:hidden">Delivery Location</span>
              {location.area}, {location.city}
            </span>
          </span>
          <span className="shrink-0 rounded-full border border-mint-200 bg-mint-50 px-3 py-1 text-[11px] font-semibold text-mint-800 sm:border-0 sm:bg-transparent sm:p-0 sm:text-mint-700 sm:underline">
            Change
          </span>
        </button>
      </div>

      {/* Free Delivery Progress */}
      <div className="fm-card mt-5 p-4">
        <div className="flex items-center justify-between gap-3 text-xs font-medium text-ink">
          <span className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-mint-700" />
            {cartTotals.freeDeliveryRemaining === 0
              ? 'You unlocked Free Express Delivery!'
              : `Add ${formatPKR(cartTotals.freeDeliveryRemaining)} more for Free Express Delivery`}
          </span>
          <span className="tabular-nums text-mint-700">{progress}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-mint-100">
          <div
            className="h-full rounded-full bg-mint-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Item Rows (Directly inspired by reference right-hand screen) */}
        <div className="space-y-3 lg:col-span-8">
          {cart.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            const lineTotal = product.price * item.quantity;

            return (
              <article
                key={item.productId}
                className="fm-card flex items-center gap-3 p-2.5 sm:gap-4 sm:p-4"
              >
                <button
                  type="button"
                  onClick={() => navigate({ page: 'product', productId: product.id })}
                  className="h-[74px] w-[74px] shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24 sm:rounded-2xl"
                  aria-label={`View ${product.name}`}
                >
                  <StudioImage crop={product.image} alt={product.name} className="h-full w-full" />
                </button>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5 sm:gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'product', productId: product.id })}
                        className="line-clamp-1 text-left font-display text-[13px] font-semibold text-ink hover:text-mint-700 sm:text-base"
                      >
                        {product.name}
                      </button>
                      <p className="mt-0.5 text-[11px] text-ink-muted tabular-nums sm:text-xs">
                        {formatPKR(product.price)} · {product.unit}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.name} from cart`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 sm:gap-3">
                    <div className="flex items-center gap-0.5 rounded-full bg-mint-50 p-1 sm:gap-1 sm:px-1.5">
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink shadow-sm hover:bg-mint-100 active:scale-95 transition-transform"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span
                        className="w-7 text-center text-xs font-semibold tabular-nums text-ink sm:w-8 sm:text-sm"
                        aria-label={`Quantity ${item.quantity}`}
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink shadow-sm hover:bg-mint-100 active:scale-95 transition-transform"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="tabular-nums font-display text-[13px] font-bold text-ink sm:text-base">
                      {formatPKR(lineTotal)}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="text-sm font-semibold text-mint-700 hover:underline"
            >
              ← Continue Shopping
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-medium text-ink-muted hover:text-rose-600"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Summary & Coupon Sidebar */}
        <aside className="grid gap-4 md:grid-cols-2 lg:block lg:space-y-4 lg:col-span-4">
          {/* Coupon Box */}
          <div className="fm-card p-5">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
              <Tag className="h-4 w-4 text-mint-700" />
              Discount Coupon
            </h2>

            {coupon ? (
              <div className="mt-3 flex items-center justify-between rounded-2xl bg-mint-50 px-4 py-3">
                <div>
                  <p className="font-display text-sm font-bold text-mint-800">{coupon.code}</p>
                  <p className="text-xs text-ink-muted">{coupon.label}</p>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  aria-label="Remove applied coupon"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink-muted hover:text-rose-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="mt-3 space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code (e.g. FAMILY10)"
                    aria-label="Coupon code"
                    className="h-10 flex-1 rounded-full border border-mint-200 bg-white px-4 text-xs uppercase text-ink placeholder:normal-case placeholder:text-ink-muted/70 focus:border-mint-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-full bg-ink px-4 text-xs font-semibold text-white hover:bg-mint-800 whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="pl-2 text-xs text-rose-600">{couponError}</p>}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {COUPONS.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCouponInput(c.code)}
                      className="rounded-lg bg-mint-50 px-2.5 py-1 text-[11px] font-medium text-mint-800 hover:bg-mint-100"
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              </form>
            )}
          </div>

          {/* Order Summary */}
          <div className="fm-card p-5">
            <h2 className="font-display text-base font-bold text-ink">Order Summary</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-muted">Subtotal</dt>
                <dd className="tabular-nums font-semibold text-ink">
                  {formatPKR(cartTotals.subtotal)}
                </dd>
              </div>
              {cartTotals.productSavings > 0 && (
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Product Savings</dt>
                  <dd className="tabular-nums font-medium text-mint-700">
                    -{formatPKR(cartTotals.productSavings)}
                  </dd>
                </div>
              )}
              {cartTotals.couponDiscount > 0 && (
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Coupon ({coupon?.code})</dt>
                  <dd className="tabular-nums font-semibold text-mint-700">
                    -{formatPKR(cartTotals.couponDiscount)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-ink-muted">Delivery Charge</dt>
                <dd className="tabular-nums font-semibold text-ink">
                  {cartTotals.deliveryFee === 0 ? (
                    <span className="text-mint-700">Free</span>
                  ) : (
                    formatPKR(cartTotals.deliveryFee)
                  )}
                </dd>
              </div>
              <div className="flex justify-between border-t border-mint-100 pt-3 text-base">
                <dt className="font-display font-bold text-ink">Final Total</dt>
                <dd className="tabular-nums font-display font-bold text-ink">
                  {formatPKR(cartTotals.total)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => navigate({ page: 'checkout' })}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-mint-800"
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
