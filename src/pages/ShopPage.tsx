import { useEffect, useMemo, useState } from 'react';
import { LayoutGrid, List, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { ALL_BRANDS, CATEGORIES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { ProductCollection, ProductFilters } from '../types';
import { filterAndSortProducts, formatPKR } from '../utils/commerce';
import { ProductCard } from '../components/ProductCard';

const PAGE_SIZE = 12;

export function ShopPage() {
  const { route, navigate } = useStore();

  const [categoryId, setCategoryId] = useState<string>(route.categoryId || 'all');
  const [search, setSearch] = useState<string>(route.search || '');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(4000);
  const [availability, setAvailability] = useState<ProductFilters['availability']>('all');
  const [sort, setSort] = useState<ProductFilters['sort']>('popular');
  const [collection, setCollection] = useState<ProductCollection | 'all'>(
    route.collection || 'all'
  );
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setCategoryId(route.categoryId || 'all');
    setSearch(route.search || '');
    setCollection(route.collection || 'all');
    setVisibleCount(PAGE_SIZE);
  }, [route.categoryId, route.search, route.collection]);

  const filtered = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        categoryId,
        search,
        brands: selectedBrands,
        minPrice: null,
        maxPrice: maxPrice >= 4000 ? null : maxPrice,
        availability,
        sort,
        collection,
      }),
    [categoryId, search, selectedBrands, maxPrice, availability, sort, collection]
  );

  const visibleProducts = filtered.slice(0, visibleCount);
  const activeCategory = CATEGORIES.find((c) => c.id === categoryId);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    setVisibleCount(PAGE_SIZE);
  };

  const resetAllFilters = () => {
    setCategoryId('all');
    setSearch('');
    setSelectedBrands([]);
    setMaxPrice(4000);
    setAvailability('all');
    setSort('popular');
    setCollection('all');
    setVisibleCount(PAGE_SIZE);
    navigate({ page: 'shop' });
  };

  const hasActiveFilters =
    categoryId !== 'all' ||
    search.trim().length > 0 ||
    selectedBrands.length > 0 ||
    maxPrice < 4000 ||
    availability !== 'all' ||
    collection !== 'all';

  const filterPanel = (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-display text-sm font-semibold text-ink">Category</h3>
        <div className="mt-2.5 max-h-60 space-y-1 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => {
              setCategoryId('all');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
              categoryId === 'all' ? 'bg-mint-600 text-white' : 'text-ink-muted hover:bg-mint-50 hover:text-ink'
            }`}
          >
            <span>All Categories</span>
            <span className="tabular-nums">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
            const active = categoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryId(cat.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                  active ? 'bg-mint-600 text-white' : 'text-ink-muted hover:bg-mint-50 hover:text-ink'
                }`}
              >
                <span className="truncate pr-2">{cat.name}</span>
                <span className="tabular-nums shrink-0">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-mint-100 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-semibold text-ink">Max Price</h3>
          <span className="tabular-nums text-xs font-semibold text-mint-700">
            {maxPrice >= 4000 ? 'Any' : formatPKR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={200}
          max={4000}
          step={100}
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setVisibleCount(PAGE_SIZE);
          }}
          aria-label="Maximum product price in PKR"
          className="mt-3 w-full accent-mint-600"
        />
        <div className="mt-1 flex justify-between text-[11px] text-ink-muted tabular-nums">
          <span>PKR 200</span>
          <span>PKR 4,000+</span>
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-mint-100 pt-5">
        <h3 className="font-display text-sm font-semibold text-ink">Availability</h3>
        <div className="mt-2.5 space-y-2 text-sm">
          {[
            { id: 'all' as const, label: 'All Items' },
            { id: 'in_stock' as const, label: 'In Stock Only' },
            { id: 'low_stock' as const, label: 'Low Stock Alerts' },
          ].map((opt) => (
            <label key={opt.id} className="flex cursor-pointer items-center gap-2.5 text-xs text-ink">
              <input
                type="radio"
                name="availability"
                checked={availability === opt.id}
                onChange={() => {
                  setAvailability(opt.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="accent-mint-600"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="border-t border-mint-100 pt-5">
        <h3 className="font-display text-sm font-semibold text-ink">Brands</h3>
        <div className="mt-2.5 max-h-48 space-y-2 overflow-y-auto pr-1">
          {ALL_BRANDS.map((brand) => (
            <label key={brand} className="flex cursor-pointer items-center gap-2.5 text-xs text-ink">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-3.5 w-3.5 rounded accent-mint-600"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-mint-50 text-xs font-semibold text-mint-800 hover:bg-mint-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="fm-page-enter mx-auto max-w-7xl px-3.5 py-4 sm:px-6 sm:py-6 lg:py-8">
      {/* Title Banner */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium text-mint-700 sm:text-xs">
            Family Mart Storefront {collection !== 'all' ? `· ${collection.replace('_', ' ')}` : ''}
          </p>
          <h1 className="mt-0.5 font-display text-xl font-bold text-ink sm:mt-1 sm:text-3xl">
            {activeCategory ? activeCategory.name : 'Shop All Products'}
          </h1>
          <p className="mt-0.5 text-xs text-ink-muted tabular-nums sm:mt-1 sm:text-sm">
            Showing {visibleProducts.length} of {filtered.length} packaged products
          </p>
        </div>

        {/* Controls Bar */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-semibold text-ink shadow-sm active:scale-95 transition-transform whitespace-nowrap shrink-0 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-mint-700" />
            Filters
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as ProductFilters['sort'])}
            aria-label="Sort products"
            className="h-10 min-w-0 flex-1 rounded-full border border-mint-200 bg-white px-3.5 text-xs font-semibold text-ink shadow-sm focus:border-mint-500 focus:outline-none sm:flex-none sm:px-4"
          >
            <option value="popular">Sort: Popularity</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="discount">Highest Discount</option>
            <option value="rating">Top Rated</option>
          </select>

          <div className="flex shrink-0 items-center rounded-full bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                viewMode === 'grid' ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                viewMode === 'list' ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Inline Search + Collection Quick Tabs */}
      <div className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:items-center sm:gap-3">
        <div className="relative w-full shrink-0 sm:flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Filter by product name or brand..."
            aria-label="Filter products by keyword"
            className="h-10 w-full rounded-full border border-mint-200 bg-white pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 shadow-sm focus:border-mint-500 focus:outline-none"
          />
        </div>

        <div className="no-scrollbar -mx-3.5 flex items-center gap-2 overflow-x-auto px-3.5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {[
            { id: 'all' as const, label: 'All' },
            { id: 'best_seller' as const, label: 'Best Sellers' },
            { id: 'special_offer' as const, label: 'Offers' },
            { id: 'new_arrival' as const, label: 'New Arrivals' },
            { id: 'popular' as const, label: 'Popular' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCollection(tab.id);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`h-9 rounded-full px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                collection === tab.id
                  ? 'bg-mint-600 text-white shadow-sm'
                  : 'bg-white text-ink-muted hover:bg-mint-50 hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="fm-card sticky top-32 p-5">{filterPanel}</div>
        </aside>

        {/* Product Results */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="fm-card flex flex-col items-center justify-center px-6 py-16 text-center">
              <Search className="h-10 w-10 text-mint-400" />
              <h2 className="mt-4 font-display text-lg font-semibold text-ink">
                No matching products found
              </h2>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">
                Try clearing a brand filter, widening your price slider, or searching for another item.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 h-10 rounded-full bg-ink px-6 text-sm font-semibold text-white hover:bg-mint-800"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3'
                    : 'space-y-4'
                }
              >
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} variant={viewMode} />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="inline-flex h-11 items-center rounded-full bg-white px-8 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-mint-600 hover:text-white"
                  >
                    Load More Products ({filtered.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters"
        >
          <div className="flex h-full w-full max-w-xs flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-mint-100 px-5 py-4">
              <h2 className="font-display text-base font-semibold text-ink">Filter Products</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-mint-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
            <div className="border-t border-mint-100 p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="h-11 w-full rounded-full bg-ink text-sm font-semibold text-white"
              >
                Show {filtered.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
