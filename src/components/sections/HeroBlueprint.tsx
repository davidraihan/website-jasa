import Image from 'next/image';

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
          <span className="px-2 font-semibold">1280 px • Desktop & Mobile</span>
          <div className="h-px flex-1 bg-blueprint/40" />
        </div>
        <span className="h-2 w-px bg-blueprint" />
      </div>

      {/* Desktop Browser Window */}
      <div
        className="wire-draw relative overflow-hidden rounded-panel border-2 border-ink bg-white shadow-md"
        style={{ '--i': 1 } as React.CSSProperties}
      >
        {/* Browser Top Bar Line */}
        <div className="flex items-center justify-between border-b border-line bg-mist/60 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-danger/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-signal" />
            <div className="h-2.5 w-2.5 rounded-full bg-success" />
          </div>
          <div className="flex items-center gap-1 rounded bg-white px-3 py-1 text-[11px] font-mono text-muted shadow-xs">
            <span className="text-blueprint">https://</span>
            <span>nextweb.id/kamu</span>
          </div>
          <div className="h-2 w-6 rounded bg-line" />
        </div>

        {/* Hero Visual Showcase with Real Image */}
        <div className="relative aspect-16/10 w-full overflow-hidden bg-mist/40">
          <Image
            src="/images/hero-banner.jpg"
            alt="Pratinjau tampilan website"
            width={640}
            height={400}
            priority
            className="h-full w-full object-cover object-center"
          />

          {/* Floating Pill: Mulai Rp 199.000 */}
          <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/95 px-3 py-1 shadow-sm backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-success" />
            <span className="text-xs font-bold text-ink">Mulai Rp 199.000</span>
          </div>

          {/* Floating Pill: 48 Jam Online */}
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full border border-ink/10 bg-blueprint px-3 py-1 text-white shadow-sm">
            <span className="text-xs font-semibold">⚡ Online dalam 48 jam</span>
          </div>
        </div>

        {/* 3 Value Stats Below */}
        <div className="grid grid-cols-3 divide-x divide-line border-t border-line bg-white py-3 text-center">
          <div>
            <p className="text-[11px] font-medium text-muted">Format</p>
            <p className="text-xs font-bold text-ink">Portofolio / Olshop</p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-muted">Perangkat</p>
            <p className="text-xs font-bold text-ink">100% Responsif HP</p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-muted">Konsultasi</p>
            <p className="text-xs font-bold text-blueprint">WhatsApp Santai</p>
          </div>
        </div>

        {/* Mobile Device Overlay (Bottom Right) */}
        <div
          className="wire-draw absolute -bottom-3 -right-2 w-32 overflow-hidden rounded-xl border-2 border-ink bg-white shadow-xl sm:w-40"
          style={{ '--i': 2 } as React.CSSProperties}
        >
          {/* Dimension Line Mobile - 360 */}
          <div className="flex items-center justify-between border-b border-line bg-mist/80 px-2 py-1 text-[9px] font-mono text-blueprint">
            <span className="font-semibold">360 px Mobile</span>
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
          </div>

          <div className="p-2 space-y-1.5">
            <div className="h-2 w-12 rounded bg-blueprint/70" />
            <div className="h-3 w-full rounded bg-ink/80" />
            <div className="h-2 w-4/5 rounded bg-line" />
            <div className="flex items-center justify-center rounded-control bg-signal py-1 text-[10px] font-bold text-ink">
              Order WhatsApp
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
