export interface MediaAssetSpec {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  viewportType: 'Desktop' | 'Mobile' | 'Portrait' | 'Repository';
  caption?: string;
}

interface PortfolioMediaProps {
  asset: MediaAssetSpec;
  priority?: boolean;
  showCaption?: boolean;
  className?: string;
}

export function PortfolioMedia({
  asset,
  priority = false,
  showCaption = true,
  className = '',
}: PortfolioMediaProps) {
  const isMobilePortrait = asset.viewportType === 'Mobile';

  return (
    <figure
      className={`overflow-hidden rounded-xl border border-white/12 bg-[#0d0e13] ${className}`}
    >
      <div
        className={`w-full overflow-hidden ${
          isMobilePortrait
            ? 'flex justify-center bg-[#090a0e] px-5 py-5'
            : ''
        }`}
      >
        <img
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className={
            isMobilePortrait
              ? 'h-auto max-h-[380px] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-xl'
              : 'block h-auto w-full object-contain'
          }
        />
      </div>

      {showCaption && (asset.caption || asset.label) && (
        <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 bg-white/[0.02] px-4 py-3 text-xs leading-relaxed text-white/70">
          <span>{asset.caption ?? asset.label}</span>
          <span className="text-[11px] text-white/45 shrink-0">
            {asset.viewportType}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
