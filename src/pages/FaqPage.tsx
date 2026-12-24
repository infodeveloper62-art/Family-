import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function FaqPage() {
  const { navigate } = useStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(FAQS.map((f) => f.category)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQS.filter((f) => {
      if (category !== 'All' && f.category !== category) return false;
      if (q && !`${f.question} ${f.answer}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [search, category]);

  return (
    <div className="fm-page-enter mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-10">
      <div className="text-center">
        <p className="text-xs font-semibold text-mint-700">Help Center</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Quick answers about delivery speed, payment methods, coupons, and order tracking
        </p>
      </div>

      <div className="mx-auto mt-6 max-w-lg">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search help articles..."
            aria-label="Search frequently asked questions"
            className="h-11 w-full rounded-full border border-mint-200 bg-white pl-11 pr-4 text-sm text-ink shadow-sm focus:border-mint-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`h-9 rounded-full px-4 text-xs font-semibold transition-colors ${
              category === cat ? 'bg-mint-600 text-white' : 'bg-white text-ink-muted hover:bg-mint-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-3">
        {filtered.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="fm-card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : faq.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div>
                  <span className="text-[11px] font-semibold text-mint-700">{faq.category}</span>
                  <h2 className="mt-0.5 font-display text-sm font-semibold text-ink sm:text-base">
                    {faq.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-mint-700' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-mint-100 px-5 py-4 text-sm leading-relaxed text-ink-muted">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[20px] bg-mint-50 p-6 text-center shadow-[0_8px_26px_-14px_rgba(10,48,41,0.11)] sm:flex-row sm:text-left">
        <div>
          <h2 className="font-display text-base font-bold text-ink">Still need assistance?</h2>
          <p className="text-sm text-ink-muted">Our customer care team is available 7 days a week.</p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'contact' })}
          className="h-10 rounded-full bg-ink px-6 text-xs font-semibold text-white hover:bg-mint-800 whitespace-nowrap"
        >
          Contact Support
        </button>
      </div>
    </div>
  );
}
