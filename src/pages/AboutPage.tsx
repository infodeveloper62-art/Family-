import { ArrowRight, Clock, ShieldCheck, Store, Truck } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/assets';
import { useStore } from '../context/StoreContext';

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="fm-page-enter mx-auto max-w-7xl space-y-12 px-4 py-6 sm:px-6 lg:py-10">
      <section className="fm-card overflow-hidden">
        <div className="grid items-stretch md:grid-cols-12">
          <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-7 lg:col-span-6 lg:p-12">
            <p className="text-xs font-semibold text-mint-700">About Family Mart</p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Everyday Convenience, Elevated for Modern Homes
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              Family Mart brings together 23 thoughtfully stocked convenience store aisles — from
              crispy snacks, chocolates, cold beverages, dairy, and bakery staples to personal care,
              laundry essentials, stationery, and mobile accessories — delivered directly to your
              doorstep with transparent PKR pricing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white hover:bg-mint-800"
              >
                Start Shopping <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'contact' })}
                className="inline-flex h-11 items-center rounded-full bg-mint-50 px-6 text-sm font-semibold text-mint-800 hover:bg-mint-100"
              >
                Contact Our Team
              </button>
            </div>
          </div>
          <div className="relative min-h-[260px] md:col-span-5 lg:col-span-6">
            <img
              src={STUDIO_ASSETS.pantryBakery}
              alt="Clean organized packaged pantry and bakery goods"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { value: '23', label: 'Curated Store Aisles' },
          { value: '30 min', label: 'Avg Express Delivery' },
          { value: '10+', label: 'Cities Covered' },
          { value: '100%', label: 'Authentic Sealed Brands' },
        ].map((stat) => (
          <div key={stat.label} className="fm-card p-6 text-center">
            <p className="font-display text-3xl font-bold text-mint-700 tabular-nums">{stat.value}</p>
            <p className="mt-1 text-xs font-medium text-ink-muted">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            icon: Store,
            title: 'Focused Packaged Selection',
            desc: 'Every aisle stocks climate-controlled, sealed consumer brands checked for shelf life before dispatch.',
          },
          {
            icon: Truck,
            title: 'Reliable Express Riders',
            desc: 'Local neighborhood dark stores keep routes short so ice cream stays cold and chips arrive uncrushed.',
          },
          {
            icon: ShieldCheck,
            title: 'Simple Payments & Support',
            desc: 'Pay flexibly with COD, Bank Transfer, Easypaisa, or JazzCash backed by responsive 48-hour exchange support.',
          },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="fm-card p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint-100 text-mint-800">
              <Icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-base font-bold text-ink">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-[20px] bg-mint-900 p-6 text-white shadow-[0_12px_30px_-14px_rgba(8,56,49,0.35)] sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-mint-300">
            <Clock className="h-6 w-6" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">Open 7 Days a Week</h2>
            <p className="mt-0.5 text-xs text-mint-100/90 sm:text-sm">
              Daily express dispatch from 8:00 AM to 11:30 PM PKT
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'categories' })}
          className="h-11 w-full rounded-full bg-white px-7 text-sm font-semibold text-ink hover:bg-mint-100 whitespace-nowrap sm:w-auto"
        >
          Browse Aisles
        </button>
      </section>
    </div>
  );
}
