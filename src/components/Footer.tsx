import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone, ShoppingBag } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { localStorageAdapter } from '../services/storage';

export function Footer() {
  const { navigate, notify } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    localStorageAdapter.saveNewsletterEmail(email);
    setSubscribed(true);
    setEmail('');
    notify('Subscribed to Family Mart weekly offers!', 'success');
  };

  return (
    <footer className="mt-10 bg-mint-900 pb-[calc(6.25rem+env(safe-area-inset-bottom))] text-white sm:mt-16 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="md:order-1 lg:order-1">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-500 text-white">
                <ShoppingBag className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                Family <span className="text-mint-300">Mart</span>
              </span>
            </button>
            <p className="mt-3 text-xs leading-relaxed text-mint-100/80 sm:mt-4 sm:text-sm">
              Your neighborhood online convenience store for snacks, drinks, dairy, pantry staples,
              personal care, household goods, and daily essentials — delivered in minutes.
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-mint-100/80 sm:mt-5 sm:space-y-2">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-mint-300 shrink-0" />
                42-C Main Boulevard, Gulberg III, Lahore
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-mint-300 shrink-0" />
                +92 42 3578 2490
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-mint-300 shrink-0" />
                care@familymart.pk
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 md:col-span-2 md:order-3 lg:col-span-2 lg:order-2">
            {/* Quick Links */}
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
              <ul className="mt-3 space-y-2 text-xs text-mint-100/80 sm:mt-4 sm:space-y-2.5 sm:text-sm">
                {[
                  { label: 'Shop All Products', page: 'shop' as const },
                  { label: 'All 23 Categories', page: 'categories' as const },
                  { label: 'Track Your Order', page: 'track' as const },
                  { label: 'My Wishlist', page: 'wishlist' as const },
                  { label: 'About Family Mart', page: 'about' as const },
                  { label: 'Contact Support', page: 'contact' as const },
                  { label: 'FAQs', page: 'faq' as const },
                ].map((item) => (
                  <li key={item.page}>
                    <button
                      type="button"
                      onClick={() => navigate({ page: item.page })}
                      className="text-left transition-colors hover:text-mint-300"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Categories */}
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Top Aisles</h3>
              <ul className="mt-3 space-y-2 text-xs text-mint-100/80 sm:mt-4 sm:space-y-2.5 sm:text-sm">
                {CATEGORIES.slice(0, 7).map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'shop', categoryId: cat.id })}
                      className="text-left transition-colors hover:text-mint-300"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:order-2 lg:order-3">
            <h3 className="font-display text-sm font-semibold text-white">Weekly Deals Letter</h3>
            <p className="mt-3 text-sm text-mint-100/80">
              Get fresh coupon codes and pantry bundle offers straight to your inbox.
            </p>
            {subscribed ? (
              <p className="mt-4 rounded-2xl bg-mint-800 px-4 py-3 text-sm font-medium text-mint-200">
                Thanks for subscribing! Watch for exclusive Family Mart coupons.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 space-y-2" noValidate>
                <div className="flex items-center gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label="Newsletter email address"
                    className="h-11 w-full rounded-full bg-mint-800 px-4 text-sm text-white placeholder:text-mint-200/60 focus:outline-none focus:ring-2 focus:ring-mint-300"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint-400 text-mint-900 transition-colors hover:bg-mint-300"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {error && <p className="pl-2 text-xs text-rose-300">{error}</p>}
              </form>
            )}

            <div className="mt-6">
              <p className="text-xs font-medium text-mint-200/80">Accepted Payments</p>
              <p className="mt-2 text-xs text-mint-100/90">
                Cash on Delivery · Bank Transfer · Easypaisa · JazzCash
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-mint-800 pt-6 text-xs text-mint-200/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Family Mart Pakistan. All rights reserved.</p>
          <p>Clean packaged essentials · Express citywide delivery</p>
        </div>
      </div>
    </footer>
  );
}
