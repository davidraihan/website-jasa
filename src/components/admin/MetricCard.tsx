import type { ReactNode } from 'react';

interface MetricCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  note?: string;
}

export function MetricCard({ icon, label, value, note }: MetricCardProps) {
  return (
    <div className="rounded-panel border border-line bg-white p-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-control bg-mist text-ink [&>svg]:h-5 [&>svg]:w-5">
        {icon}
      </div>
      <div className="mt-4">
        <p className="text-sm text-muted">{label}</p>
        <p className="mt-1 font-display text-2xl font-bold tabular-nums text-ink">{value}</p>
        {note && <p className="mt-1 text-xs text-muted">{note}</p>}
      </div>
    </div>
  );
}
