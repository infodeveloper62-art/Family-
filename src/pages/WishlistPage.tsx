import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlist, moveAllWishlistToCart, clearWishlist, navigate } = useStore();
  const savedProducts = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (savedProducts.length === 0) {
    return (
      <div className="fm-page-enter mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="fm-card flex flex-col items-center px-6 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-100 text-mint-700">
            <Heart className="h-8 w-8" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-ink">Your wishlist is empty</h1>
          <p className="mt-2 max-w-md text-sm text-ink-muted">
            Tap the heart icon on any product to bookmark favorites for your next Family Mart restock.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="mt-6 h-11 rounded-full bg-ink px-7 text-sm font-semibold text-white hover:bg-mint-800"
          >
            Explore Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fm-page-enter mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">My Wishlist</h1>
          <p className="mt-1 text-sm text-ink-muted tabular-nums">
            {savedProducts.length} saved {savedProducts.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={moveAllWishlistToCart}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-semibold text-white hover:bg-mint-800"
          >
            <ShoppingCart className="h-4 w-4" />
            Move All to Cart
          </button>
          <button
            type="button"
            onClick={clearWishlist}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-ink-muted shadow-sm hover:text-rose-600"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {savedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
