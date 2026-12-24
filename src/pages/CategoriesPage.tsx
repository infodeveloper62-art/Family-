import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { Category } from '../types';
import { StudioImage } from '../components/StudioImage';

const GROUPS: { id: 'all' | Category['group']; label: string }[] = [
  { id: 'all', label: 'All 23 Aisles' },
  { id: 'snacks', label: 'Snacks & Sweets' },
  { id: 'beverages', label: 'Drinks & Dairy' },
  { id: 'pantry', label: 'Pantry & Bakery' },
  { id: 'care', label: 'Care & Baby' },
  { id: 'home', label: 'Home & Tech' },
];

export function CategoriesPage() {
  const { navigate } = useStore();
  const [group, setGroup] = useState<'all' | Category['group']>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CATEGORIES.filter((cat) => {
      if (group !== 'all' && cat.group !== group) return false;
      if (q && !`${cat.name} ${cat.description}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [group, search]);

  return (
    <div className="fm-page-enter mx-auto max-w-7xl px-3.5 py-4 sm:px-6 sm:py-6 lg:py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <p className="text-[11px] font-medium text-mint-700 sm:text-xs">Family Mart Aisles</p>
          <h1 className="mt-0.5 font-display text-xl font-bold text-ink sm:mt-1 sm:text-3xl">
            Browse All Categories
          </h1>
          <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
            23 organized convenience store categories for fast shopping
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find a category..."
            aria-label="Search categories"
            className="h-10 w-full rounded-full border border-mint-200 bg-white pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 shadow-sm focus:border-mint-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Group Tabs */}
      <div className="no-scrollbar -mx-3.5 mt-4 flex gap-2 overflow-x-auto px-3.5 pb-1 sm:mx-0 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:px-0">
        {GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGroup(g.id)}
            className={`h-9 rounded-full px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 active:scale-[0.98] sm:h-10 sm:px-4 ${
              group === g.id
                ? 'bg-mint-600 text-white shadow-sm'
                : 'bg-white text-ink-muted hover:bg-mint-50 hover:text-ink'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="fm-card mt-5 py-14 text-center sm:mt-6 sm:py-16">
          <p className="font-display text-base font-semibold text-ink">No categories match “{search}”</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setGroup('all');
            }}
            className="mt-4 h-10 rounded-full bg-ink px-6 text-xs font-semibold text-white"
          >
            Show All Categories
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {filtered.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate({ page: 'shop', categoryId: cat.id })}
                className="fm-card fm-card-hover group flex items-center gap-3 p-2.5 text-left active:scale-[0.99] sm:p-3 lg:gap-4 lg:p-3.5"
              >
                <StudioImage
                  crop={cat.image}
                  alt={cat.name}
                  className="h-[74px] w-[74px] shrink-0 rounded-xl sm:h-[72px] sm:w-[72px] sm:rounded-2xl lg:h-24 lg:w-24"
                  imgClassName="group-hover:brightness-[1.03]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-mint-700 tabular-nums sm:text-xs">
                    {count} {count === 1 ? 'Product' : 'Products'}
                  </p>
                  <h2 className="mt-0.5 line-clamp-2 font-display text-sm font-semibold leading-snug text-ink group-hover:text-mint-700 lg:text-base">
                    {cat.name}
                  </h2>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-ink-muted sm:mt-1 sm:text-xs">
                    {cat.description}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint-50 text-mint-800 transition-colors group-hover:bg-ink group-hover:text-white lg:h-9 lg:w-9">
                  <ArrowRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
