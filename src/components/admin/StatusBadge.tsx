import { cn } from '@/lib/cn';
import type { ConsultationStatus, OrderStatus } from '@/types';

const orderStatusMap: Record<OrderStatus, { label: string; style: string }> = {
  pending: { label: 'Menunggu', style: 'bg-amber-50 text-amber-700' },
  processing: { label: 'Diproses', style: 'bg-blueprint-50 text-blueprint' },
  completed: { label: 'Selesai', style: 'bg-green-50 text-success' },
  cancelled: { label: 'Dibatalkan', style: 'bg-red-50 text-danger' },
};

const consultStatusMap: Record<ConsultationStatus, { label: string; style: string }> = {
  new: { label: 'Baru', style: 'bg-amber-50 text-amber-700' },
  reviewed: { label: 'Ditinjau', style: 'bg-blueprint-50 text-blueprint' },
  archived: { label: 'Arsip', style: 'bg-mist text-muted' },
};

export function OrderStatusBadge({ status }: { status: string }) {
  const cfg = orderStatusMap[(status as OrderStatus) ?? 'pending'] ?? orderStatusMap.pending;
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', cfg.style)}>
      {cfg.label}
    </span>
  );
}

export function ConsultationStatusBadge({ status }: { status: string }) {
  const cfg = consultStatusMap[(status as ConsultationStatus) ?? 'new'] ?? consultStatusMap.new;
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', cfg.style)}>
      {cfg.label}
    </span>
  );
}
