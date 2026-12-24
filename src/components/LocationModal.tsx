import { Check, MapPin, Truck, X } from 'lucide-react';
import { DELIVERY_LOCATIONS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function LocationModal() {
  const { location, setLocation, isLocationModalOpen, setLocationModalOpen } = useStore();

  if (!isLocationModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-mint-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-100 text-mint-800">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <h2 id="location-modal-title" className="font-display text-base font-semibold text-ink">
                Select Delivery Location
              </h2>
              <p className="text-xs text-ink-muted">Choose your area for accurate ETA</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLocationModalOpen(false)}
            aria-label="Close location selector"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-mint-50 hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-2 overflow-y-auto p-4">
          {DELIVERY_LOCATIONS.map((loc) => {
            const active = loc.city === location.city && loc.area === location.area;
            return (
              <button
                key={`${loc.city}-${loc.area}`}
                type="button"
                onClick={() => setLocation(loc)}
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors ${
                  active
                    ? 'border-mint-500 bg-mint-50'
                    : 'border-mint-100 bg-white hover:border-mint-300 hover:bg-mint-50/50'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {loc.area}, {loc.city}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-muted">
                    <Truck className="h-3.5 w-3.5 text-mint-600" />
                    Express delivery {loc.eta.toLowerCase()}
                  </p>
                </div>
                {active && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint-600 text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
