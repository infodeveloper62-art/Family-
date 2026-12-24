import { Grid2X2, Heart, Home, ShoppingBag, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { PageId } from '../types';

const TABS: { id: PageId; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'categories', label: 'Categories', Icon: Grid2X2 },
  { id: 'wishlist', label: 'Wishlist', Icon: Heart },
  { id: 'cart', label: 'Cart', Icon: ShoppingBag },
  { id: 'account', label: 'Profile', Icon: User },
];

export function MobileBottomNav() {
  const { route, navigate, cartTotals, wishlist } = useStore();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3.5 right-3.5 z-40 mx-auto max-w-[360px] md:hidden"
    >
      <div className="grid grid-cols-5 items-center rounded-full border border-mint-300/90 bg-white/96 px-1.5 py-1 shadow-[0_14px_34px_-10px_rgba(8,56,49,0.28)] backdrop-blur-md">
        {TABS.map(({ id, label, Icon }) => {
          const isActive =
            route.page === id ||
            (id === 'categories' && (route.page === 'shop' || route.page === 'product'));
          const badgeCount =
            id === 'cart' ? cartTotals.itemCount : id === 'wishlist' ? wishlist.length : 0;

          return (
            <button
              key={id}
              type="button"
              onClick={() => navigate({ page: id })}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className="group relative flex min-h-[44px] flex-col items-center justify-center rounded-full active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500"
            >
              <span
                className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 ${
                  isActive
                    ? 'fm-active-circle text-mint-900 ring-1 ring-mint-400/50'
                    : 'text-ink-muted group-hover:text-ink'
                }`}
              >
                <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.25 : 1.75} />
                {badgeCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-ink px-1 text-[9px] font-bold text-white tabular-nums shadow-sm">
                    {badgeCount > 9 ? '9+' : badgeCount}
                  </span>
                )}
              </span>
              <span className="sr-only">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
