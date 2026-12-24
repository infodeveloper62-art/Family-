import { useState } from 'react';
import { Package } from 'lucide-react';
import type { ImageCrop } from '../types';
import { computeCropTransform } from '../utils/commerce';

interface StudioImageProps {
  crop: ImageCrop;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
}

export function StudioImage({
  crop,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);
  const { txPercent, tyPercent, scale } = computeCropTransform(crop.cx, crop.cy, crop.scale);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: crop.tone || '#eef6f3' }}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-mint-100 to-mint-50 p-3 text-center text-mint-800">
          <Package className="h-6 w-6 opacity-70" />
          <span className="line-clamp-2 text-xs font-medium">{alt}</span>
        </div>
      ) : (
        <img
          src={crop.src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full select-none object-cover transition-transform duration-300 ${imgClassName}`}
          style={{
            transformOrigin: '0 0',
            transform: `translate(${txPercent}%, ${tyPercent}%) scale(${scale})`,
          }}
        />
      )}
    </div>
  );
}
