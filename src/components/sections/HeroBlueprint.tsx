export function HeroBlueprint() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-xl select-none"
    >
      {/* Dimension Line Top - 1280 */}
      <div
        className="wire-draw mb-2 flex items-center justify-between text-xs font-mono text-blueprint"
        style={{ '--i': 0 } as React.CSSProperties}
      >
        <span className="h-2 w-px bg-blueprint" />
        <div className="flex flex-1 items-center px-2">
          <div className="h-px flex-1 bg-blueprint/40" />
          <span className="px-2 font-semibold">1280 px</span>
          <div className="h-px flex-1 bg-blueprint/40" />
        </div>
        <span className="h-2 w-px bg-blueprint" />
      </div>

      {/* Desktop Browser Window */}
      <div
        className="wire-draw relative rounded-panel border-2 border-ink bg-white p-5 shadow-sm"
        style={{ '--i': 1 } as React.CSSProperties}
      >
        {/* Browser Top Bar Line */}
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
          <div className="h-3 w-20 rounded bg-line" />
          <div className="flex gap-2">
            <div className="h-2.5 w-12 rounded bg-mist" />
            <div className="h-2.5 w-12 rounded bg-mist" />
            <div className="h-2.5 w-12 rounded bg-mist" />
          </div>
        </div>

        {/* Browser Hero Content Wireframe */}
        <div className="grid grid-cols-5 gap-4">
          <div className="col-span-3 space-y-3 py-2">
            <div className="h-6 w-5/6 rounded bg-ink/80" />
            <div className="h-4 w-full rounded bg-line" />
            <div className="h-4 w-4/6 rounded bg-line" />
            <div className="pt-2">
              <div className="h-8 w-28 rounded-control bg-signal" />
            </div>
          </div>

          {/* Image Block with Diagonal Cross */}
          <div className="relative col-span-2 aspect-4/3 rounded border border-line bg-mist/60 overflow-hidden">
            <svg
              className="absolute inset-0 h-full w-full stroke-line"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              <line x1="0" y1="0" x2="100" y2="100" strokeWidth="1" />
              <line x1="100" y1="0" x2="0" y2="100" strokeWidth="1" />
            </svg>
          </div>
        </div>

        {/* 3 Small Feature Cards Below */}
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line/60 pt-4">
          <div className="h-10 rounded border border-line bg-mist/30" />
          <div className="h-10 rounded border border-line bg-mist/30" />
          <div className="h-10 rounded border border-line bg-mist/30" />
        </div>

        {/* Mobile Device Overlay (Bottom Right) */}
        <div
          className="wire-draw absolute -bottom-5 -right-3 w-36 rounded-xl border-2 border-ink bg-paper p-2.5 shadow-md sm:w-44"
          style={{ '--i': 2 } as React.CSSProperties}
        >
          {/* Dimension Line Mobile - 360 */}
          <div className="mb-1.5 flex items-center justify-between text-[10px] font-mono text-blueprint">
            <span className="h-1.5 w-px bg-blueprint" />
            <span className="font-semibold">360 px</span>
            <span className="h-1.5 w-px bg-blueprint" />
          </div>

          <div className="space-y-1.5">
            <div className="h-2 w-10 rounded bg-line" />
            <div className="h-3 w-full rounded bg-ink/70" />
            <div className="h-2 w-5/6 rounded bg-line" />
            <div className="h-4 w-14 rounded-control bg-signal" />
            <div className="aspect-16/9 rounded border border-line bg-mist/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
