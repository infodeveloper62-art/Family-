import { useState } from 'react';
import { Check, Heart, ShoppingCart, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { formatPKR, getDiscountPercent } from '../utils/commerce';
import { StudioImage } from './StudioImage';

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'list';
}

export function ProductCard({ product, variant = 'grid' }: ProductCardProps) {
  const { navigate, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercent(product.originalPrice, product.price);
  const isOut = product.availability === 'Out of Stock';

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOut) return;
    addToCart(product.id, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const openProduct = () => navigate({ page: 'product', productId: product.id });

  const availabilityColor =
    product.availability === 'In Stock'
      ? 'text-mint-700'
      : product.availability === 'Low Stock'
      ? 'text-amber-700'
      : 'text-rose-700';

  if (variant === 'list') {
    return (
      <article className="fm-card fm-card-hover flex flex-col gap-4 p-3 sm:flex-row sm:items-center sm:p-4">
        <button
          type="button"
          onClick={openProduct}
          className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 sm:w-44"
          aria-label={`View ${product.name}`}
        >
          <StudioImage crop={product.image} alt={product.name} className="h-full w-full" />
          {discount > 0 && (
            <span className="absolute left-2.5 top-2.5 rounded-full bg-ink/80 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
              {discount}% off
            </span>
          )}
        </button>

        <div className="flex flex-1 flex-col gap-2 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-ink-muted">
                {product.brand} · {product.unit}
              </p>
              <button
                type="button"
                onClick={openProduct}
                className="mt-0.5 text-left font-display text-base font-semibold text-ink hover:text-mint-700 focus-visible:outline-none focus-visible:underline"
              >
                {product.name}
              </button>
            </div>
            <button
              type="button"
              onClick={handleWishlist}
              aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint-50 transition-colors hover:bg-mint-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 ${
                wishlisted ? 'text-rose-500' : 'text-ink-muted'
              }`}
            >
              <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <p className="line-clamp-2 text-sm text-ink-muted">{product.description}</p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-baseline gap-2.5">
              <span className="tabular-nums text-lg font-bold text-ink">
                {formatPKR(product.price)}
              </span>
              {discount > 0 && (
                <span className="tabular-nums text-xs text-ink-muted line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
              <span className={`text-xs font-medium ${availabilityColor}`}>
                · {product.availability}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-ink-muted tabular-nums">
                · <Star className="h-3.5 w-3.5 text-amber-500" fill="currentColor" /> {product.rating.toFixed(1)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={isOut}
              aria-label={`Add ${product.name} to cart`}
              className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 ${
                isOut
                  ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                  : justAdded
                  ? 'bg-mint-600 text-white'
                  : 'bg-ink text-white hover:bg-mint-800 active:scale-[0.98]'
              }`}
            >
              {justAdded ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
              {isOut ? 'Out of Stock' : justAdded ? 'Added' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="fm-card fm-card-hover group flex h-full w-full flex-col p-2 sm:p-3">
      <div className="relative overflow-hidden rounded-xl bg-mint-50 sm:rounded-2xl">
        <button
          type="button"
          onClick={openProduct}
          aria-label={`View ${product.name}`}
          className="block aspect-[4/3] w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mint-500"
        >
          <StudioImage
            crop={product.image}
            alt={product.name}
            className="h-full w-full"
            imgClassName="group-hover:brightness-[1.03]"
          />
        </button>

        {discount > 0 && (
          <span className="pointer-events-none absolute left-1.5 top-1.5 rounded-full bg-ink/82 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm sm:left-2 sm:top-2 sm:px-2.5 sm:text-[11px]">
            {discount}% off
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 shadow-sm transition-transform after:absolute after:-inset-2 after:content-[''] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 sm:right-2 sm:top-2 sm:h-8 sm:w-8 ${
            wishlisted ? 'text-rose-500' : 'text-ink-muted hover:text-rose-500'
          }`}
        >
          <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between px-0.5 pb-0.5 pt-2 sm:px-1 sm:pb-1 sm:pt-3">
        <div>
          <p className="truncate text-[10.5px] font-medium text-ink-muted sm:text-[11px]">
            {product.brand} · {product.unit}
          </p>
          <button
            type="button"
            onClick={openProduct}
            className="mt-0.5 line-clamp-2 min-h-[2.35rem] text-left font-display text-[13px] font-semibold leading-snug text-ink transition-colors hover:text-mint-700 focus-visible:outline-none focus-visible:underline sm:mt-1 sm:min-h-0 sm:text-[15px]"
          >
            {product.name}
          </button>
          <p className={`mt-0.5 text-[10.5px] font-medium sm:mt-1 sm:text-[11px] ${availabilityColor}`}>
            {product.availability}
          </p>
        </div>

        <div className="mt-2.5 flex items-end justify-between gap-1.5 sm:mt-3 sm:gap-2">
          <div className="min-w-0">
            <p className="tabular-nums text-[14px] font-bold leading-none text-ink sm:text-base">
              {formatPKR(product.price)}
            </p>
            {discount > 0 ? (
              <p className="mt-0.5 tabular-nums text-[10.5px] text-ink-muted line-through sm:mt-1 sm:text-[11px]">
                {formatPKR(product.originalPrice)}
              </p>
            ) : (
              <p className="mt-0.5 text-[10.5px] text-transparent sm:hidden" aria-hidden="true">
                —
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={isOut}
            aria-label={isOut ? `${product.name} is out of stock` : `Add ${product.name} to cart`}
            title={isOut ? 'Out of stock' : 'Add to cart'}
            className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all after:absolute after:-inset-1 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 sm:h-10 sm:w-10 ${
              isOut
                ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                : justAdded
                ? 'bg-mint-600 text-white scale-105'
                : 'bg-ink text-white hover:bg-mint-800 active:scale-95'
            }`}
          >
            {justAdded ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </article>
  );
}
