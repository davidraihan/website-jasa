'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { ConsultationRecord, ConsultationStatus, OrderRecord, OrderStatus } from '@/types';
import { formatDateId, formatRupiah } from '@/lib/format';
import { ConsultationStatusBadge, OrderStatusBadge } from '@/components/admin/StatusBadge';
import { cn } from '@/lib/cn';

interface OrdersManagerProps {
  initialOrders: OrderRecord[];
  initialConsultations: ConsultationRecord[];
}

type ActiveTab = 'orders' | 'consultations';

export function OrdersManager({ initialOrders, initialConsultations }: OrdersManagerProps) {
  const router = useRouter();
  const [tab, setTab] = useState<ActiveTab>('orders');
  const [orders, setOrders] = useState(initialOrders);
  const [consultations, setConsultations] = useState(initialConsultations);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [editStatus, setEditStatus] = useState<OrderStatus>('pending');
  const [editNote, setEditNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const openOrderEditor = (order: OrderRecord) => {
    setSelectedOrder(order);
    setEditStatus(order.status);
    setEditNote(order.adminNote);
    setFeedback(null);
  };

  const handleSaveOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedOrder.id,
          status: editStatus,
          adminNote: editNote,
        }),
      });
      if (!res.ok) throw new Error('Gagal memperbarui status pesanan.');
      setOrders((prev) =>
        prev.map((o) =>
          o.id === selectedOrder.id
            ? { ...o, status: editStatus, adminNote: editNote, updatedAt: Date.now() }
            : o,
        ),
      );
      setSelectedOrder(null);
      setFeedback(`Pesanan ${selectedOrder.orderCode} diperbarui.`);
      router.refresh();
    } catch (err: unknown) {
      setFeedback(err instanceof Error ? err.message : 'Gagal memperbarui pesanan.');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateConsult = async (id: string, status: ConsultationStatus) => {
    setFeedback(null);
    const res = await fetch('/api/admin/consultations', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setConsultations((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
      setFeedback('Status konsultasi diperbarui.');
      router.refresh();
    }
  };

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      o.orderCode.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerEmail.toLowerCase().includes(q)
    );
  });

  const filteredConsults = consultations.filter((c) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return c.nama.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Kategori masuk" className="inline-flex rounded-control bg-mist p-1">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'orders'}
            onClick={() => setTab('orders')}
            className={cn(
              'min-h-10 rounded-control px-4 text-sm font-semibold transition-colors',
              tab === 'orders' ? 'bg-white text-ink shadow-xs' : 'text-muted hover:text-ink',
            )}
          >
            Pesanan paket ({orders.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'consultations'}
            onClick={() => setTab('consultations')}
            className={cn(
              'min-h-10 rounded-control px-4 text-sm font-semibold transition-colors',
              tab === 'consultations' ? 'bg-white text-ink shadow-xs' : 'text-muted hover:text-ink',
            )}
          >
            Konsultasi ({consultations.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            type="search"
            aria-label="Cari nama, email, atau kode"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama / email / kode"
            className="min-h-10 rounded-control border border-line bg-white px-3 text-sm text-ink focus:border-blueprint focus:outline-none"
          />
          {tab === 'orders' && (
            <select
              aria-label="Filter status pesanan"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-h-10 rounded-control border border-line bg-white px-3 text-sm text-ink focus:border-blueprint focus:outline-none"
            >
              <option value="all">Semua status</option>
              <option value="pending">Menunggu</option>
              <option value="processing">Diproses</option>
              <option value="completed">Selesai</option>
              <option value="cancelled">Dibatalkan</option>
            </select>
          )}
        </div>
      </div>

      {feedback && (
        <p role="status" aria-live="polite" className="rounded-control border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink">
          {feedback}
        </p>
      )}

      {tab === 'orders' ? (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className={cn('rounded-panel border border-line bg-white p-5', selectedOrder ? 'xl:col-span-8' : 'xl:col-span-12')}>
            {filteredOrders.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">Tidak ada pesanan yang sesuai.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-xs font-medium text-muted">
                      <th className="py-3 pr-3">Order</th>
                      <th className="py-3 pr-3">Pelanggan</th>
                      <th className="py-3 pr-3">Paket</th>
                      <th className="py-3 pr-3 text-right">Harga</th>
                      <th className="py-3 pr-3">Status</th>
                      <th className="py-3 pl-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-mist/25">
                        <td className="py-3.5 pr-3">
                          <span className="font-mono text-xs font-bold text-ink">{order.orderCode}</span>
                          <p className="text-xs text-muted">{formatDateId(order.createdAt)}</p>
                        </td>
                        <td className="py-3.5 pr-3">
                          <p className="font-medium text-ink">{order.customerName}</p>
                          <p className="text-xs text-muted">{order.customerEmail} · {order.customerPhone}</p>
                        </td>
                        <td className="py-3.5 pr-3">
                          <p className="text-ink">{order.packageName}</p>
                          {order.voucherCode && (
                            <p className="text-xs font-medium text-success">
                              Voucher {order.voucherCode} (-{formatRupiah(order.discountAmount)})
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 pr-3 text-right font-semibold tabular-nums text-ink">
                          {formatRupiah(order.finalPrice)}
                        </td>
                        <td className="py-3.5 pr-3">
                          <OrderStatusBadge status={order.status} />
                        </td>
                        <td className="py-3.5 pl-3 text-right">
                          <button
                            type="button"
                            onClick={() => openOrderEditor(order)}
                            className="inline-flex min-h-9 items-center rounded-control border border-line px-3 text-xs font-semibold text-ink hover:bg-mist"
                          >
                            Kelola
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {selectedOrder && (
            <form
              onSubmit={handleSaveOrder}
              className="xl:col-span-4 rounded-panel border border-line bg-white p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-ink">
                  Detail {selectedOrder.orderCode}
                </h2>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="text-xs font-semibold text-muted hover:text-ink"
                >
                  Tutup
                </button>
              </div>

              <div className="space-y-2 rounded-control bg-mist/40 p-3.5 text-xs">
                <p><strong className="text-ink">Pelanggan:</strong> {selectedOrder.customerName}</p>
                <p><strong className="text-ink">Kontak:</strong> {selectedOrder.customerEmail} / {selectedOrder.customerPhone}</p>
                {selectedOrder.addons.length > 0 && (
                  <p><strong className="text-ink">Add-on:</strong> {selectedOrder.addons.join(', ')}</p>
                )}
                <p><strong className="text-ink">Brief:</strong> {selectedOrder.notes}</p>
              </div>

              <div>
                <label htmlFor="edit-order-status" className="block text-sm font-semibold text-ink">
                  Status pesanan
                </label>
                <select
                  id="edit-order-status"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                  className="mt-1.5 min-h-11 w-full rounded-control border border-muted/70 bg-white px-3 text-sm text-ink focus:border-blueprint focus:outline-none"
                >
                  <option value="pending">Menunggu</option>
                  <option value="processing">Diproses</option>
                  <option value="completed">Selesai</option>
                  <option value="cancelled">Dibatalkan</option>
                </select>
              </div>

              <div>
                <label htmlFor="edit-order-note" className="block text-sm font-semibold text-ink">
                  Catatan admin (tampil di akun pelanggan)
                </label>
                <textarea
                  id="edit-order-note"
                  rows={3}
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  className="mt-1.5 w-full rounded-control border border-muted/70 bg-white p-3 text-sm text-ink focus:border-blueprint focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-4 text-sm font-semibold text-ink hover:bg-signal-soft disabled:opacity-60"
              >
                {saving ? 'Menyimpan…' : 'Simpan perubahan'}
              </button>
            </form>
          )}
        </div>
      ) : (
        <div className="rounded-panel border border-line bg-white p-5">
          {filteredConsults.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">Belum ada konsultasi masuk.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-xs font-medium text-muted">
                    <th className="py-3 pr-3">Pengirim</th>
                    <th className="py-3 pr-3">Kebutuhan &amp; Paket</th>
                    <th className="py-3 pr-3">Pesan</th>
                    <th className="py-3 pr-3">Status</th>
                    <th className="py-3 pl-3 text-right">Ubah status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filteredConsults.map((item) => (
                    <tr key={item.id} className="hover:bg-mist/25 align-top">
                      <td className="py-3.5 pr-3">
                        <p className="font-medium text-ink">{item.nama}</p>
                        <p className="text-xs text-muted">{item.email} · {item.phone}</p>
                        <p className="text-xs text-muted">{formatDateId(item.createdAt)}</p>
                      </td>
                      <td className="py-3.5 pr-3 text-xs">
                        <p className="font-medium text-ink">{item.jenisKebutuhan}</p>
                        <p className="text-muted">Paket: {item.paket}</p>
                        {item.voucherCode && (
                          <p className="font-semibold text-success">Voucher: {item.voucherCode}</p>
                        )}
                      </td>
                      <td className="py-3.5 pr-3 max-w-xs text-xs leading-relaxed text-ink">
                        {item.pesan}
                      </td>
                      <td className="py-3.5 pr-3">
                        <ConsultationStatusBadge status={item.status} />
                      </td>
                      <td className="py-3.5 pl-3 text-right">
                        <select
                          aria-label={`Status konsultasi ${item.nama}`}
                          value={item.status}
                          onChange={(e) =>
                            handleUpdateConsult(item.id, e.target.value as ConsultationStatus)
                          }
                          className="min-h-9 rounded-control border border-line bg-white px-2.5 text-xs font-medium text-ink"
                        >
                          <option value="new">Baru</option>
                          <option value="reviewed">Ditinjau</option>
                          <option value="archived">Arsip</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
