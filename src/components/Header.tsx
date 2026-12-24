import { useMemo, useRef, useState, useEffect } from 'react';
import {
  ChevronDown,
  Heart,
  MapPin,
  Search,
  ShoppingBag,
  Truck,
  User,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { PageId } from '../types';
import { formatPKR } from '../utils/commerce';
import { StudioImage } from './StudioImage';

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'categories', label: 'Categories' },
  { id: 'track', label: 'Track Order' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'faq', label: 'FAQ' },
];

export function Header() {
  const {
    route,
    navigate,
    cartTotals,
    wishlist,
    location,
    setLocationModalOpen,
    user,
  } = useStore();

  const [query, setQuery] = useState(route.search || '');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (route.page === 'shop' && typeof route.search === 'string') {
      setQuery(route.search);
    }
  }, [route.page, route.search]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed)
    ).slice(0, 6);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDropdownOpen(false);
    navigate({ page: 'shop', search: query.trim(), categoryId: 'all' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-mint-200/60 fm-glass-nav">
      {/* Main Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-3.5 py-2 sm:gap-3 sm:px-6 lg:gap-6 lg:py-3">
        {/* Mobile Location + Brand Lockup (reference-inspired compact app bar) */}
        <div className="flex min-w-0 items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            aria-label="Family Mart Home"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-mint-800 shadow-[0_4px_14px_-6px_rgba(8,56,49,0.22)] active:scale-95 transition-transform"
          >
            <MapPin className="h-4 w-4 text-mint-700" />
          </button>
          <button
            type="button"
            onClick={() => setLocationModalOpen(true)}
            aria-label={`Change delivery location, currently ${location.area}, ${location.city}`}
            className="min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 rounded-lg"
          >
            <span className="block text-[10px] font-medium leading-tight text-ink-muted truncate">
              Family Mart
            </span>
            <span className="flex items-center gap-0.5 text-[13px] font-semibold leading-tight text-ink whitespace-nowrap">
              <span className="max-w-[116px] truncate">{location.city}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
            </span>
          </button>
        </div>

        {/* Brand (Tablet / Desktop) */}
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className="hidden items-center gap-2.5 whitespace-nowrap shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 md:flex"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-800 text-white shadow-sm">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
            Family <span className="text-mint-600">Mart</span>
          </span>
        </button>

        {/* Location Selector (Desktop) */}
        <button
          type="button"
          onClick={() => setLocationModalOpen(true)}
          aria-label={`Change delivery location, currently ${location.area}, ${location.city}`}
          className="hidden items-center gap-2 rounded-2xl bg-white px-3 py-1.5 text-left shadow-sm transition-colors hover:bg-mint-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 lg:flex shrink-0"
        >
          <MapPin className="h-4 w-4 text-mint-700 shrink-0" />
          <span className="leading-tight">
            <span className="block text-[10px] font-medium text-ink-muted">Deliver to</span>
            <span className="flex items-center gap-1 text-xs font-semibold text-ink whitespace-nowrap">
              {location.city}
              <ChevronDown className="h-3 w-3 text-ink-muted" />
            </span>
          </span>
        </button>

        {/* Desktop Search Bar */}
        <div ref={searchContainerRef} className="relative hidden flex-1 max-w-xl md:block">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-ink-muted" />
            <input
              type="search"
              value={query}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Search products..."
              aria-label="Search products"
              className="h-11 w-full rounded-full border border-mint-200/80 bg-white pl-11 pr-[74px] text-sm text-ink placeholder:text-ink-muted/70 shadow-sm transition-colors focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-12 flex h-7 w-7 items-center justify-center rounded-full text-ink-muted hover:bg-mint-50 hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-1.5 flex h-8 items-center justify-center rounded-full bg-ink px-3.5 text-xs font-medium text-white transition-colors hover:bg-mint-800 whitespace-nowrap"
            >
              Find
            </button>
          </form>

          {dropdownOpen && query.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-mint-100 bg-white shadow-xl">
              {suggestions.length === 0 ? (
                <p className="px-4 py-4 text-sm text-ink-muted">
                  No packaged items match “{query.trim()}”. Press Enter to browse all products.
                </p>
              ) : (
                <div className="divide-y divide-mint-100/70">
                  {suggestions.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        navigate({ page: 'product', productId: p.id });
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-mint-50"
                    >
                      <StudioImage
                        crop={p.image}
                        alt={p.name}
                        className="h-10 w-10 shrink-0 rounded-lg"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-ink">{p.name}</p>
                        <p className="text-xs text-ink-muted">{p.brand} · {p.unit}</p>
                      </div>
                      <span className="tabular-nums text-xs font-semibold text-mint-800 shrink-0">
                        {formatPKR(p.price)}
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="block w-full bg-mint-50 px-4 py-2.5 text-center text-xs font-semibold text-mint-800 hover:bg-mint-100"
                  >
                    See all results for “{query.trim()}”
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Mobile Location ETA pill (matches reference) */}
          <button
            type="button"
            onClick={() => setLocationModalOpen(true)}
            aria-label={`Delivery location ${location.city}, ${location.eta}`}
            className="flex h-9 items-center gap-1.5 rounded-full bg-white px-2.5 text-[11px] font-semibold text-ink shadow-[0_4px_14px_-6px_rgba(8,56,49,0.2)] active:scale-95 transition-transform md:hidden whitespace-nowrap"
          >
            <Truck className="h-3.5 w-3.5 text-mint-600" />
            <span>{location.eta}</span>
          </button>

          {/* Desktop Wishlist */}
          <button
            type="button"
            onClick={() => navigate({ page: 'wishlist' })}
            aria-label={`Wishlist, ${wishlist.length} items`}
            className="relative hidden h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-colors hover:bg-mint-50 hover:text-mint-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 md:flex"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-mint-600 px-1 text-[10px] font-bold text-white tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Desktop Account */}
          <button
            type="button"
            onClick={() => navigate({ page: 'account' })}
            className="hidden h-10 items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-ink shadow-sm transition-colors hover:bg-mint-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 md:flex whitespace-nowrap shrink-0"
          >
            <User className="h-4 w-4 text-mint-700" />
            <span>{user ? user.fullName.split(' ')[0] : 'Login / Sign Up'}</span>
          </button>

          {/* Live Cart Button */}
          <button
            type="button"
            onClick={() => navigate({ page: 'cart' })}
            aria-label={`Shopping cart, ${cartTotals.itemCount} items`}
            className="flex h-9 items-center gap-1.5 rounded-full bg-ink px-3 text-[11px] font-semibold text-white shadow-sm transition-all hover:bg-mint-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 whitespace-nowrap shrink-0 sm:h-10 sm:gap-2 sm:px-4 sm:text-xs"
          >
            <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="tabular-nums">{String(cartTotals.itemCount).padStart(2, '0')}</span>
            <span className="hidden lg:inline">· {formatPKR(cartTotals.total)}</span>
          </button>
        </div>
      </div>

      {/* Clean Single-Line Secondary Navigation (Tablet / Desktop) */}
      <nav
        aria-label="Primary navigation"
        className="hidden border-t border-mint-100/80 md:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2">
          <div className="flex min-w-0 items-center gap-4 lg:gap-6">
            {NAV_LINKS.map((link) => {
              const active = route.page === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigate({ page: link.id })}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-mint-700 ${
                    active ? 'text-mint-700' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-2 h-0.5 rounded-full bg-mint-600" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setLocationModalOpen(true)}
            aria-label={`Change delivery location, currently ${location.area}, ${location.city}`}
            className="hidden items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink shadow-sm transition-colors hover:bg-mint-50 md:flex lg:hidden whitespace-nowrap shrink-0"
          >
            <MapPin className="h-3.5 w-3.5 text-mint-700 shrink-0" />
            <span>{location.city}</span>
            <ChevronDown className="h-3 w-3 text-ink-muted" />
          </button>

          <p className="hidden items-center gap-1.5 text-xs text-ink-muted whitespace-nowrap shrink-0 lg:flex">
            <Truck className="h-3.5 w-3.5 text-mint-600" />
            <span>Free delivery on orders over PKR 2,500 · {location.eta}</span>
          </p>
        </div>
      </nav>
    </header>
  );
}
