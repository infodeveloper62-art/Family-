import { useEffect, useState } from 'react';
import { CheckCircle2, Package, Search, Truck } from 'lucide-react';
import { SEEDED_DEMO_ORDER } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { Order } from '../types';
import { formatPKR } from '../utils/commerce';
import { StudioImage } from '../components/StudioImage';

const STAGES: Order['status'][] = ['Confirmed', 'Packing', 'Out for Delivery', 'Delivered'];

export function OrderTrackingPage() {
  const { route, orders } = useStore();
  const [query, setQuery] = useState(route.orderId || '');
  const [found, setFound] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  const performLookup = (id: string) => {
    const clean = id.trim().toUpperCase();
    setSearched(true);
    const match = orders.find((o) => o.id.toUpperCase() === clean) || null;
    setFound(match);
  };

  useEffect(() => {
    if (route.orderId) {
      setQuery(route.orderId);
      performLookup(route.orderId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.orderId]);

  const stageIdx = found ? STAGES.indexOf(found.status) : -1;

  return (
    <div className="fm-page-enter mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-10">
      <div className="text-center">
        <p className="text-xs font-semibold text-mint-700">Live Fulfillment Lookup</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
          Track Your Order
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Enter your Family Mart order ID (try{' '}
          <button
            type="button"
            onClick={() => {
              setQuery(SEEDED_DEMO_ORDER.id);
              performLookup(SEEDED_DEMO_ORDER.id);
            }}
            className="font-semibold text-mint-700 underline"
          >
            {SEEDED_DEMO_ORDER.id}
          </button>
          )
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          performLookup(query);
        }}
        className="mx-auto mt-6 flex max-w-xl gap-2"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Order ID (e.g. FM-2026-1042)"
            aria-label="Order ID"
            className="h-12 w-full rounded-full border border-mint-200 bg-white pl-11 pr-4 text-sm text-ink shadow-sm focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200"
          />
        </div>
        <button
          type="submit"
          className="h-12 rounded-full bg-ink px-6 text-sm font-semibold text-white hover:bg-mint-800 whitespace-nowrap"
        >
          Track Order
        </button>
      </form>

      {searched && !found && (
        <div className="fm-card mt-8 p-10 text-center">
          <Package className="mx-auto h-10 w-10 text-mint-400" />
          <h2 className="mt-3 font-display text-lg font-semibold text-ink">Order not found</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Double check the order number from your confirmation receipt, or try {SEEDED_DEMO_ORDER.id}.
          </p>
        </div>
      )}

      {found && (
        <div className="fm-card mt-8 space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-mint-100 pb-5">
            <div>
              <p className="text-xs text-ink-muted">Order Number</p>
              <h2 className="font-display text-xl font-bold text-ink">{found.id}</h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                Placed on {new Date(found.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-mint-100 px-3.5 py-1 text-xs font-semibold text-mint-800">
                <Truck className="h-3.5 w-3.5" />
                {found.status}
              </p>
              <p className="mt-1 text-xs font-medium text-ink-muted">{found.etaText}</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STAGES.map((stage, idx) => {
              const done = idx <= stageIdx;
              return (
                <div
                  key={stage}
                  className={`rounded-2xl p-4 text-center transition-colors ${
                    done ? 'bg-mint-600 text-white' : 'bg-mint-50 text-ink-muted'
                  }`}
                >
                  <CheckCircle2
                    className={`mx-auto h-5 w-5 ${done ? 'text-white' : 'text-mint-300'}`}
                  />
                  <p className="mt-2 font-display text-xs font-semibold">{stage}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 rounded-2xl bg-mint-50/70 p-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-ink-muted">Recipient</p>
              <p className="font-semibold text-ink">{found.customer.fullName}</p>
              <p className="text-xs text-ink-muted">{found.customer.phone}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">Delivery Address</p>
              <p className="text-ink">
                {found.customer.address}, {found.customer.city}
              </p>
            </div>
          </div>

          <div className="space-y-3 border-t border-mint-100 pt-5">
            <h3 className="font-display text-sm font-bold text-ink">Package Contents</h3>
            {found.items.map((item) => (
              <div key={item.productId} className="flex items-center justify-between gap-3 text-sm">
                <div className="flex min-w-0 items-center gap-3">
                  <StudioImage crop={item.image} alt={item.name} className="h-11 w-11 rounded-xl shrink-0" />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{item.name}</p>
                    <p className="text-xs text-ink-muted tabular-nums">
                      Qty {item.quantity} × {formatPKR(item.unitPrice)}
                    </p>
                  </div>
                </div>
                <span className="tabular-nums font-semibold text-ink shrink-0">
                  {formatPKR(item.lineTotal)}
                </span>
              </div>
            ))}

            <div className="flex justify-between border-t border-mint-100 pt-4 text-base">
              <span className="font-display font-bold text-ink">Order Total</span>
              <span className="tabular-nums font-display font-bold text-mint-800">
                {formatPKR(found.total)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
