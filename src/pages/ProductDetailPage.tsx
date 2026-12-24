import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatPKR, getDiscountPercent } from '../utils/commerce';
import { ProductCard } from '../components/ProductCard';
import { StudioImage } from '../components/StudioImage';

export function ProductDetailPage() {
  const { route, navigate, getProductById, addToCart, toggleWishlist, isWishlisted, location } =
    useStore();
  const [qty, setQty] = useState(1);

  const product = (route.productId && getProductById(route.productId)) || PRODUCTS[0];
  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const discount = getDiscountPercent(product.originalPrice, product.price);
  const wishlisted = isWishlisted(product.id);
  const isOut = product.availability === 'Out of Stock';

  const related = useMemo(() => {
    const sameCat = PRODUCTS.filter(
      (p) => p.categoryId === product.categoryId && p.id !== product.id
    );
    const others = PRODUCTS.filter(
      (p) => p.categoryId !== product.categoryId && p.id !== product.id
    );
    return [...sameCat, ...others].slice(0, 4);
  }, [product]);

  const handleAdd = () => {
    if (isOut) return;
    addToCart(product.id, qty);
  };

  return (
    <div className="fm-page-enter mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Breadcrumb / Back */}
      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-semibold text-ink shadow-sm hover:bg-mint-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Shop
        </button>
        {category && (
          <>
            <span>/</span>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', categoryId: category.id })}
              className="hover:text-mint-700"
            >
              {category.name}
            </button>
          </>
        )}
        <span>/</span>
        <span className="truncate font-medium text-ink">{product.name}</span>
      </div>

      {/* Main Contiguous Purchase Module */}
      <div className="fm-card grid items-start gap-6 p-4 sm:p-6 md:grid-cols-12 lg:gap-8 lg:p-8">
        <div className="md:col-span-5 lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl bg-mint-50">
            <StudioImage
              crop={product.image}
              alt={product.name}
              loading="eager"
              className="aspect-[4/3] w-full"
            />
            {discount > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-white">
                Save {discount}%
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between md:col-span-7 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold text-mint-700">
              {product.brand} · {category?.name || 'Family Mart'} · SKU {product.sku}
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 font-semibold text-ink tabular-nums">
                <Star className="h-4 w-4 text-amber-500" fill="currentColor" />
                {product.rating.toFixed(1)}
              </span>
              <span className="text-ink-muted tabular-nums">({product.reviewCount} reviews)</span>
              <span className="text-ink-muted">·</span>
              <span
                className={`font-semibold ${
                  product.availability === 'In Stock'
                    ? 'text-mint-700'
                    : product.availability === 'Low Stock'
                    ? 'text-amber-700'
                    : 'text-rose-700'
                }`}
              >
                {product.availability}
                {product.stockCount > 0 ? ` (${product.stockCount} left)` : ''}
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-ink tabular-nums">
                {formatPKR(product.price)}
              </span>
              {discount > 0 && (
                <span className="text-base text-ink-muted line-through tabular-nums">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
              <span className="text-xs font-medium text-ink-muted">per {product.unit}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted">{product.description}</p>

            <ul className="mt-5 space-y-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-sm text-ink">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-100 text-mint-700">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 space-y-4 border-t border-mint-100 pt-6">
            <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3">
              <div className="flex h-11 shrink-0 items-center rounded-full border border-mint-200 bg-mint-50 px-1.5 lg:h-12 lg:px-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-7 text-center text-sm font-bold tabular-nums lg:w-10">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                disabled={isOut}
                className={`inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-all whitespace-nowrap lg:h-12 lg:gap-2 lg:px-6 lg:text-sm ${
                  isOut
                    ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                    : 'bg-ink text-white hover:bg-mint-800 active:scale-[0.98]'
                }`}
              >
                <ShoppingCart className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {isOut ? 'Out of Stock' : `Add to Cart · ${formatPKR(product.price * qty)}`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors lg:h-12 lg:w-12 ${
                  wishlisted
                    ? 'border-rose-200 bg-rose-50 text-rose-500'
                    : 'border-mint-200 bg-white text-ink-muted hover:text-rose-500'
                }`}
              >
                <Heart className="h-5 w-5" fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="grid gap-2 text-xs text-ink-muted sm:grid-cols-2">
              <p className="flex items-center gap-2 rounded-2xl bg-mint-50 px-3.5 py-2.5">
                <Truck className="h-4 w-4 text-mint-700 shrink-0" />
                <span>{location.eta} express delivery in {location.city}</span>
              </p>
              <p className="flex items-center gap-2 rounded-2xl bg-mint-50 px-3.5 py-2.5">
                <ShieldCheck className="h-4 w-4 text-mint-700 shrink-0" />
                <span>Origin: {product.origin || 'Pakistan'} · Sealed authentic pack</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-12" aria-labelledby="related-heading">
        <h2 id="related-heading" className="font-display text-xl font-bold text-ink sm:text-2xl">
          You Might Also Like
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
