import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Tag,
  Truck,
} from 'lucide-react';
import { STUDIO_ASSETS } from '../data/assets';
import {
  CATEGORIES,
  COUPONS,
  CUSTOMER_REVIEWS,
  PRODUCTS,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { localStorageAdapter } from '../services/storage';
import { ProductCard } from '../components/ProductCard';
import { StudioImage } from '../components/StudioImage';

export function HomePage() {
  const { navigate, location, notify } = useStore();
  const [selectedCat, setSelectedCat] = useState<string>(CATEGORIES[0].id);
  const [mobileSearch, setMobileSearch] = useState('');
  const [heroSlide, setHeroSlide] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterErr, setNewsletterErr] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const heroSlides = useMemo(
    () => [
      {
        title: 'Everyday Essentials Delivered Fast',
        subtitle:
          'Snacks, cold drinks, dairy, tea, pantry staples, personal care & home items — straight to your door.',
        cta: 'Shop Essentials',
        action: () => navigate({ page: 'shop' }),
        tag: 'Up to 25% Off Weekly Deals',
        image: STUDIO_ASSETS.heroBanner,
        dark: false,
      },
      {
        title: 'Stock Up on Snacks & Cold Drinks',
        subtitle:
          'Bundle your favorite Lays, Oreo, Dairy Milk, Pepsi, and Red Bull packs with code FAMILY10.',
        cta: 'Explore Offers',
        action: () => navigate({ page: 'shop', collection: 'special_offer' }),
        tag: 'Use Code FAMILY10',
        image: STUDIO_ASSETS.promoBanner,
        dark: true,
      },
    ],
    [navigate]
  );

  const currentHero = heroSlides[heroSlide];

  const sections = useMemo(() => {
    const used = new Set<string>();
    const pickUnique = (collection: 'best_seller' | 'popular' | 'new_arrival' | 'special_offer' | 'recommended', count: number) => {
      const picked = PRODUCTS.filter((p) => p.collections.includes(collection) && !used.has(p.id)).slice(0, count);
      for (const p of picked) used.add(p.id);
      if (picked.length < count) {
        for (const p of PRODUCTS) {
          if (!used.has(p.id)) {
            picked.push(p);
            used.add(p.id);
            if (picked.length >= count) break;
          }
        }
      }
      return picked;
    };

    return {
      bestSellers: pickUnique('best_seller', 8),
      popularItems: pickUnique('popular', 4),
      newArrivals: pickUnique('new_arrival', 4),
      specialOffers: pickUnique('special_offer', 4),
      recommendedItems: pickUnique('recommended', 4),
    };
  }, []);

  const { bestSellers, popularItems, newArrivals, specialOffers, recommendedItems } = sections;

  const handleMobileSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ page: 'shop', search: mobileSearch.trim(), categoryId: 'all' });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterErr('Enter a valid email address.');
      return;
    }
    setNewsletterErr('');
    localStorageAdapter.saveNewsletterEmail(newsletterEmail);
    setNewsletterDone(true);
    setNewsletterEmail('');
    notify('You are subscribed to Family Mart offers!', 'success');
  };

  return (
    <div className="fm-page-enter mx-auto max-w-7xl space-y-6 px-3.5 py-3 sm:space-y-12 sm:px-6 sm:py-6 lg:space-y-16 lg:py-8">
      {/* Mobile Search Bar (inspired by reference) */}
      <form onSubmit={handleMobileSearch} className="flex items-center gap-2 md:hidden">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={mobileSearch}
            onChange={(e) => setMobileSearch(e.target.value)}
            placeholder="Search snacks, drinks & more..."
            aria-label="Search store products"
            className="h-11 w-full rounded-full border border-mint-200/80 bg-white/95 pl-10 pr-4 text-[13px] text-ink placeholder:text-ink-muted/70 shadow-[0_6px_18px_-10px_rgba(8,56,49,0.18)] focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200"
          />
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          aria-label="Open product filters"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-mint-200/80 bg-white/95 text-ink shadow-[0_6px_18px_-10px_rgba(8,56,49,0.18)] active:scale-95 transition-transform"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      </form>

      {/* Hero Promotional Banner */}
      <section aria-label="Featured promotion" className="relative">
        <div
          className={`relative overflow-hidden rounded-[22px] sm:rounded-3xl shadow-[0_14px_34px_-18px_rgba(8,56,49,0.28)] ${
            currentHero.dark ? 'bg-mint-900 text-white' : 'bg-[#d9f2ec] text-ink'
          }`}
        >
          {/* Mobile seamless integrated banner (zero seam, generous clearance from bag) */}
          <div className="relative h-[180px] w-full overflow-hidden sm:hidden">
            <img
              src={currentHero.image}
              alt={currentHero.title}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover ${
                currentHero.dark
                  ? 'object-[88%_center] opacity-90'
                  : 'translate-x-4 object-[96%_62%] scale-[1.04]'
              }`}
            />
            <div
              className={`absolute inset-0 ${
                currentHero.dark
                  ? 'bg-gradient-to-r from-mint-900 via-mint-900/92 via-[56%] to-mint-900/15'
                  : 'bg-gradient-to-r from-[#d4efe8] via-[#daf2ec]/96 via-[50%] to-transparent'
              }`}
            />
            <div className="relative z-10 flex h-full max-w-[57%] flex-col justify-center pl-4 pr-1 py-4">
              <p
                className={`text-[10.5px] font-semibold tracking-tight whitespace-nowrap truncate ${
                  currentHero.dark ? 'text-mint-300' : 'text-mint-800'
                }`}
              >
                {currentHero.dark ? 'Use Code FAMILY10' : 'Up to 25% Off Weekly'}
              </p>
              <h1 className="mt-1 font-display text-[19px] font-bold leading-[1.16] tracking-tight">
                {currentHero.dark ? (
                  <>
                    Snacks & Cold
                    <br />
                    Drinks Deals
                  </>
                ) : (
                  <>
                    Daily Essentials
                    <br />
                    Delivered Fast
                  </>
                )}
              </h1>
              <p
                className={`mt-1.5 line-clamp-2 text-[11px] leading-[1.35] ${
                  currentHero.dark ? 'text-mint-100/90' : 'text-ink-muted'
                }`}
              >
                {currentHero.dark
                  ? 'Lays, Oreo & Red Bull packs.'
                  : 'Snacks, drinks & home care.'}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={currentHero.action}
                  className={`inline-flex h-9 items-center gap-1 rounded-full px-4 text-[11.5px] font-semibold whitespace-nowrap shadow-sm active:scale-[0.97] transition-transform ${
                    currentHero.dark
                      ? 'bg-white text-ink'
                      : 'bg-ink text-white'
                  }`}
                >
                  {currentHero.dark ? 'Explore Offers' : 'Shop Now'}
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Tablet / Desktop widescreen split */}
          <div className="relative hidden min-h-[320px] sm:block lg:min-h-[390px]">
            <img
              src={currentHero.image}
              alt={currentHero.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-[86%_center] lg:object-right"
            />
            <div
              className={`absolute inset-0 ${
                currentHero.dark
                  ? 'bg-gradient-to-r from-mint-900 via-mint-900/90 via-[56%] to-mint-900/15'
                  : 'bg-gradient-to-r from-[#d9f2ec] via-[#e2f5f0]/92 via-[54%] to-transparent'
              }`}
            />

            <div className="relative z-10 flex min-h-[320px] max-w-[56%] flex-col justify-center px-7 py-8 md:max-w-[53%] md:px-9 md:py-9 lg:min-h-[390px] lg:max-w-[550px] lg:px-14 lg:py-10">
              <p
                className={`text-xs font-semibold tracking-wide ${
                  currentHero.dark ? 'text-mint-300' : 'text-mint-800'
                }`}
              >
                {currentHero.tag} · {location.eta} in {location.city}
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold leading-[1.12] md:text-[32px] lg:mt-2.5 lg:text-[42px] xl:text-[46px]">
                {currentHero.title}
              </h1>
              <p
                className={`mt-2.5 max-w-md text-[13.5px] leading-relaxed md:text-sm lg:mt-3 lg:text-base ${
                  currentHero.dark ? 'text-mint-100/90' : 'text-ink-muted'
                }`}
              >
                {currentHero.subtitle}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5 lg:mt-6 lg:gap-3">
                <button
                  type="button"
                  onClick={currentHero.action}
                  className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-transform active:scale-[0.98] whitespace-nowrap lg:h-11 lg:px-6 lg:text-sm ${
                    currentHero.dark
                      ? 'bg-white text-ink hover:bg-mint-100'
                      : 'bg-ink text-white hover:bg-mint-800'
                  }`}
                >
                  {currentHero.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'categories' })}
                  className={`inline-flex h-10 items-center rounded-full px-4 text-xs font-semibold transition-colors whitespace-nowrap lg:h-11 lg:px-5 lg:text-sm ${
                    currentHero.dark
                      ? 'bg-mint-800/80 text-white hover:bg-mint-700'
                      : 'bg-white/90 text-ink hover:bg-white'
                  }`}
                >
                  Browse 23 Aisles
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Switcher Dots */}
        <div className="mt-2.5 flex items-center justify-center gap-1.5">
          {heroSlides.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setHeroSlide(idx)}
              aria-label={`Show slide ${idx + 1}: ${slide.title}`}
              className={`h-1.5 rounded-full transition-all sm:h-2 ${
                heroSlide === idx ? 'w-6 bg-mint-600 sm:w-7' : 'w-1.5 bg-mint-300 hover:bg-mint-400 sm:w-2'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Quick Store Benefits Strip (compact swipeable row on mobile) */}
      <section
        className="no-scrollbar -mx-3.5 flex gap-2.5 overflow-x-auto px-3.5 pb-0.5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-3 sm:px-0 lg:grid-cols-4 lg:gap-4"
        aria-label="Store benefits"
      >
        {[
          { icon: Clock, title: `${location.eta} Express`, desc: `${location.city} delivery` },
          { icon: Truck, title: 'Free Over PKR 2,500', desc: 'Flat PKR 180 below' },
          { icon: Tag, title: 'Active Coupons', desc: 'FAMILY10 · MINT15' },
          { icon: ShieldCheck, title: '100% Sealed Brands', desc: 'Authentic items' },
        ].map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="fm-card flex min-w-[166px] shrink-0 items-center gap-2.5 px-3 py-2.5 sm:min-w-0 sm:items-start sm:gap-3 sm:p-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-mint-100 text-mint-800 sm:h-10 sm:w-10">
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-xs font-semibold text-ink sm:text-sm">{title}</p>
              <p className="truncate text-[11px] text-ink-muted sm:mt-0.5 sm:text-xs">{desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Shop by Categories (reference-inspired thumbnail tabs + compact mobile preview) */}
      <section aria-labelledby="home-categories-heading">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="home-categories-heading" className="font-display text-[17px] font-bold text-ink sm:text-2xl">
              Categories
            </h2>
            <p className="mt-0.5 hidden text-sm text-ink-muted sm:block">
              Explore all 23 curated aisles — snacks, beverages, pantry, care & more
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'categories' })}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-mint-700 hover:text-mint-900 whitespace-nowrap shrink-0 sm:gap-1 sm:text-sm"
          >
            View All <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>

        {/* Scrollable Category Pills (matching attached reference) */}
        <div className="no-scrollbar -mx-3.5 mt-3 flex gap-2.5 overflow-x-auto px-3.5 pb-1.5 sm:mx-0 sm:mt-5 sm:gap-3 sm:px-0">
          {CATEGORIES.slice(0, 12).map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCat(cat.id);
                  navigate({ page: 'shop', categoryId: cat.id });
                }}
                className={`flex shrink-0 items-center gap-2 rounded-2xl p-1 pr-3 shadow-sm transition-all whitespace-nowrap active:scale-[0.98] sm:gap-2.5 sm:p-1.5 sm:pr-4 ${
                  active
                    ? 'bg-mint-500 text-white shadow-md shadow-mint-500/20'
                    : 'bg-white text-ink hover:bg-mint-50'
                }`}
              >
                <StudioImage
                  crop={cat.image}
                  alt={cat.name}
                  className="h-9 w-9 rounded-xl shrink-0 sm:h-10 sm:w-10"
                />
                <span className="text-xs font-semibold sm:text-sm">{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Visual Category Grid: hidden on mobile to keep Best Selling Products above the fold like reference */}
        <div className="mt-5 hidden grid-cols-3 gap-3 sm:grid md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
          {CATEGORIES.slice(0, 12).map((cat) => (
            <button
              key={`tile-${cat.id}`}
              type="button"
              onClick={() => navigate({ page: 'shop', categoryId: cat.id })}
              className="fm-card fm-card-hover group flex flex-col items-center p-2.5 text-center"
            >
              <StudioImage
                crop={cat.image}
                alt={cat.name}
                className="aspect-[4/3] w-full rounded-xl"
                imgClassName="group-hover:brightness-[1.03]"
              />
              <span className="mt-2.5 line-clamp-1 font-display text-[13px] font-semibold text-ink">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Best Selling Products */}
      <section aria-labelledby="best-sellers-heading">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="best-sellers-heading" className="font-display text-[17px] font-bold text-ink sm:text-2xl">
              Best Selling Products
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">Customer favorites reordered every week</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', collection: 'best_seller' })}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-mint-700 hover:text-mint-900 whitespace-nowrap shrink-0 sm:gap-1 sm:text-sm"
          >
            View All <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-4 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Promotional Coupons & Mid Banner */}
      <section
        aria-label="Special discount coupons"
        className="relative overflow-hidden rounded-[22px] bg-mint-900 text-white shadow-lg sm:rounded-3xl"
      >
        <img
          src={STUDIO_ASSETS.promoBanner}
          alt="Cold beverages, snacks, and chocolates promotional bundle"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-55 sm:opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mint-900/95 via-mint-900/88 to-mint-900/80 sm:bg-gradient-to-r sm:from-mint-900/95 sm:via-mint-900/85 sm:to-mint-900/20" />
        <div className="relative z-10 grid items-center gap-5 px-4 py-6 sm:gap-6 sm:px-8 sm:py-9 md:grid-cols-12 lg:px-14 lg:py-12">
          <div className="min-w-0 md:col-span-8 lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-wide text-mint-300 sm:text-xs">
              Special Offers & Bundle Savings
            </p>
            <h2 className="mt-1.5 font-display text-[21px] font-bold leading-snug sm:mt-2 sm:text-2xl lg:text-3xl">
              Save Extra with Live Checkout Coupons
            </h2>
            <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-mint-100/90 sm:mt-2 sm:text-sm">
              Tap a code below to copy and unlock instant PKR savings inside your cart.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:mt-5 sm:flex sm:flex-wrap sm:gap-2.5 lg:gap-3">
              {COUPONS.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(c.code).catch(() => {});
                    }
                    notify(`Copied coupon code ${c.code} — apply it in Cart`, 'info');
                  }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-left backdrop-blur-md transition-colors hover:bg-white/20 active:scale-[0.99] sm:block sm:rounded-2xl sm:px-3.5 sm:py-2.5 lg:px-4"
                >
                  <span className="font-display text-xs font-bold tracking-wide text-mint-300 sm:block sm:text-sm">
                    {c.code}
                  </span>
                  <span className="text-[11px] font-medium text-white/90 sm:mt-0.5 sm:block sm:text-mint-100/85">
                    {c.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-0 md:col-span-4 md:text-right lg:col-span-5">
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', collection: 'special_offer' })}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-ink shadow-sm transition-transform hover:bg-mint-100 active:scale-[0.98] whitespace-nowrap sm:h-11 sm:w-auto lg:h-12 lg:px-7 lg:text-sm"
            >
              Shop Special Offers <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section aria-labelledby="popular-heading">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="popular-heading" className="font-display text-[17px] font-bold text-ink sm:text-2xl">
              Popular Products
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">Trending across Lahore, Karachi & Islamabad</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', collection: 'popular' })}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-mint-700 hover:text-mint-900 whitespace-nowrap shrink-0 sm:gap-1 sm:text-sm"
          >
            View All <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
        <div className="no-scrollbar -mx-3.5 mt-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3.5 pb-1.5 sm:mx-0 sm:mt-5 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {popularItems.map((p) => (
            <div key={p.id} className="flex w-[45%] min-w-[162px] max-w-[200px] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section aria-labelledby="new-arrivals-heading">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="new-arrivals-heading" className="font-display text-[17px] font-bold text-ink sm:text-2xl">
              New Arrivals
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">Freshly stocked imports and household additions</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', collection: 'new_arrival' })}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-mint-700 hover:text-mint-900 whitespace-nowrap shrink-0 sm:gap-1 sm:text-sm"
          >
            View All <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
        <div className="no-scrollbar -mx-3.5 mt-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3.5 pb-1.5 sm:mx-0 sm:mt-5 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {newArrivals.map((p) => (
            <div key={p.id} className="flex w-[45%] min-w-[162px] max-w-[200px] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Special Offers Grid */}
      <section aria-labelledby="special-offers-heading">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="special-offers-heading" className="font-display text-[17px] font-bold text-ink sm:text-2xl">
              Special Offers
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">Marked-down value packs and weekly drops</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', collection: 'special_offer' })}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-mint-700 hover:text-mint-900 whitespace-nowrap shrink-0 sm:gap-1 sm:text-sm"
          >
            View All <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
        <div className="no-scrollbar -mx-3.5 mt-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3.5 pb-1.5 sm:mx-0 sm:mt-5 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {specialOffers.map((p) => (
            <div key={p.id} className="flex w-[45%] min-w-[162px] max-w-[200px] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Products */}
      <section aria-labelledby="recommended-heading">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="recommended-heading" className="font-display text-[17px] font-bold text-ink sm:text-2xl">
              Recommended for You
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">Balanced picks for everyday routines</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', collection: 'recommended' })}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-mint-700 hover:text-mint-900 whitespace-nowrap shrink-0 sm:gap-1 sm:text-sm"
          >
            View All <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
        <div className="no-scrollbar -mx-3.5 mt-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3.5 pb-1.5 sm:mx-0 sm:mt-5 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {recommendedItems.map((p) => (
            <div key={p.id} className="flex w-[45%] min-w-[162px] max-w-[200px] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews (snap carousel on mobile, 3-col grid on desktop) */}
      <section aria-labelledby="reviews-heading">
        <div className="sm:text-center">
          <h2 id="reviews-heading" className="font-display text-[17px] font-bold text-ink sm:text-2xl">
            Trusted by Households Nationwide
          </h2>
          <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
            Real feedback from everyday Family Mart shoppers
          </p>
        </div>
        <div className="no-scrollbar -mx-3.5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3.5 pb-1 sm:mt-6 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:px-0">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="fm-card flex w-[80vw] max-w-[300px] shrink-0 snap-start flex-col justify-between p-4 sm:p-6 md:w-auto md:max-w-none"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="currentColor" />
                  ))}
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-ink sm:mt-3 sm:text-sm">“{review.comment}”</p>
              </div>
              <div className="mt-4 border-t border-mint-100 pt-2.5 sm:mt-5 sm:pt-3">
                <p className="font-display text-xs font-semibold text-ink sm:text-sm">
                  {review.name} · <span className="font-normal text-ink-muted">{review.city}</span>
                </p>
                <p className="mt-0.5 text-[11px] text-mint-700 sm:text-xs">
                  {review.verified} · {review.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Inline Newsletter Subscription Section */}
      <section className="overflow-hidden rounded-[20px] bg-gradient-to-br from-mint-100 via-white to-mint-50 p-5 shadow-[0_8px_26px_-14px_rgba(10,48,41,0.11)] sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-xl font-bold text-ink sm:text-3xl">
            Get Weekly Deals & Coupon Codes
          </h2>
          <p className="mt-1.5 text-xs text-ink-muted sm:mt-2 sm:text-base">
            Join shoppers receiving exclusive discounts on snacks, drinks, tea, dairy, and household packs.
          </p>
          {newsletterDone ? (
            <p className="mt-4 inline-flex rounded-full bg-mint-700 px-5 py-2.5 text-xs font-semibold text-white sm:mt-5 sm:px-6 sm:py-3 sm:text-sm">
              Subscribed! Watch your inbox for our next coupon drop.
            </p>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="mx-auto mt-5 flex max-w-md flex-col gap-2.5 sm:mt-6 sm:flex-row"
              noValidate
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email for weekly deals"
                className="h-11 w-full shrink-0 rounded-full border border-mint-200 bg-white px-4 text-sm text-ink placeholder:text-ink-muted/70 shadow-sm focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-200 sm:h-12 sm:flex-1 sm:px-5"
              />
              <button
                type="submit"
                className="h-11 w-full shrink-0 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-mint-800 whitespace-nowrap sm:h-12 sm:w-auto sm:px-7"
              >
                Subscribe
              </button>
            </form>
          )}
          {newsletterErr && <p className="mt-2 text-xs text-rose-600">{newsletterErr}</p>}
        </div>
      </section>
    </div>
  );
}
