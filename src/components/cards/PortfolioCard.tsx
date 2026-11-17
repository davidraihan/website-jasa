import type { PortfolioItem } from '@/types';
import { Badge } from '@/components/ui/Badge';

interface PortfolioCardProps {
  item: PortfolioItem;
}

export function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-panel border border-line bg-white p-5 sm:p-6 transition-colors hover:border-blueprint/40">
      <div>
        {/* CSS Wireframe Thumbnail */}
        <div
          aria-hidden="true"
          className="relative aspect-4/3 w-full overflow-hidden rounded-lg border border-line bg-mist/60 p-3 select-none"
        >
          {item.layout === 'hero' && (
            <div className="h-full flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-line/60 pb-1.5">
                <div className="h-2 w-12 rounded bg-line" />
                <div className="h-2 w-8 rounded bg-line" />
              </div>
              <div className="grid grid-cols-2 gap-2 my-auto">
                <div className="space-y-1.5">
                  <div className="h-3.5 w-full rounded bg-ink/70" />
                  <div className="h-2 w-4/5 rounded bg-line" />
                  <div className="h-2.5 w-12 rounded bg-signal mt-2" />
                </div>
                <div className="h-16 rounded border border-line bg-blueprint/15 flex items-center justify-center">
                  <div className="h-6 w-6 rounded-full bg-blueprint/25" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1 pt-1">
                <div className="h-4 rounded bg-mist" />
                <div className="h-4 rounded bg-mist" />
                <div className="h-4 rounded bg-mist" />
              </div>
            </div>
          )}

          {item.layout === 'catalog' && (
            <div className="h-full flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-line/60 pb-1.5">
                <div className="h-2 w-16 rounded bg-line" />
                <div className="h-2 w-6 rounded bg-line" />
              </div>
              <div className="grid grid-cols-3 gap-2 my-auto">
                <div className="space-y-1">
                  <div className="aspect-square rounded border border-line bg-blueprint/15" />
                  <div className="h-1.5 w-full rounded bg-ink/60" />
                  <div className="h-1.5 w-3/4 rounded bg-line" />
                </div>
                <div className="space-y-1">
                  <div className="aspect-square rounded border border-line bg-blueprint/15" />
                  <div className="h-1.5 w-full rounded bg-ink/60" />
                  <div className="h-1.5 w-3/4 rounded bg-line" />
                </div>
                <div className="space-y-1">
                  <div className="aspect-square rounded border border-line bg-blueprint/15" />
                  <div className="h-1.5 w-full rounded bg-ink/60" />
                  <div className="h-1.5 w-3/4 rounded bg-line" />
                </div>
              </div>
              <div className="h-2 w-24 rounded bg-line" />
            </div>
          )}

          {item.layout === 'article' && (
            <div className="h-full flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-line/60 pb-1.5">
                <div className="h-2 w-12 rounded bg-line" />
                <div className="h-2 w-8 rounded bg-line" />
              </div>
              <div className="space-y-2 my-auto">
                <div className="h-3 w-4/5 rounded bg-ink/70" />
                <div className="h-1.5 w-full rounded bg-line" />
                <div className="h-1.5 w-full rounded bg-line" />
                <div className="h-1.5 w-3/4 rounded bg-line" />
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-line/40">
                <div className="h-4 w-4 rounded-full bg-line" />
                <div className="h-1.5 w-16 rounded bg-line" />
              </div>
            </div>
          )}
        </div>

        {/* Content Details */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-blueprint">
            {item.category}
          </span>
          {item.isSample && (
            <Badge variant="sample">Contoh</Badge>
          )}
        </div>

        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-muted">
          {item.summary}
        </p>
      </div>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line/60 pt-4">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex rounded bg-mist px-2 py-0.5 text-xs text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
