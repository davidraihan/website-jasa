import { Suspense } from 'react';
import { desc } from 'drizzle-orm';
import { getDb } from '@/db';
import { consultations, orders } from '@/db/schema';
import { requireAdmin } from '@/lib/admin-auth';
import type {
  ConsultationRecord,
  ConsultationStatus,
  OrderRecord,
  OrderStatus,
  PackageId,
} from '@/types';
import { OrdersManager } from '@/components/admin/OrdersManager';

async function OrdersContent() {
  await requireAdmin();
  const db = await getDb();
  const [orderRows, consultRows] = await Promise.all([
    db.select().from(orders).orderBy(desc(orders.createdAt)).all(),
    db.select().from(consultations).orderBy(desc(consultations.createdAt)).all(),
  ]);

  const initialOrders: OrderRecord[] = orderRows.map((o) => ({
    id: o.id,
    orderCode: o.orderCode,
    userId: o.userId,
    customerName: o.customerName,
    customerEmail: o.customerEmail,
    customerPhone: o.customerPhone,
    packageId: o.packageId as PackageId,
    packageName: o.packageName,
    basePrice: o.basePrice,
    discountAmount: o.discountAmount,
    finalPrice: o.finalPrice,
    voucherCode: o.voucherCode,
    addons: JSON.parse(o.addonsJson || '[]') as string[],
    notes: o.notes,
    status: o.status as OrderStatus,
    adminNote: o.adminNote,
    createdAt: o.createdAt,
    updatedAt: o.updatedAt,
  }));

  const initialConsultations: ConsultationRecord[] = consultRows.map((c) => ({
    id: c.id,
    nama: c.nama,
    email: c.email,
    phone: c.phone,
    jenisKebutuhan: c.jenisKebutuhan,
    paket: c.paket,
    kesiapanMateri: c.kesiapanMateri,
    pesan: c.pesan,
    voucherCode: c.voucherCode,
    status: c.status as ConsultationStatus,
    createdAt: c.createdAt,
  }));

  return (
    <OrdersManager
      initialOrders={initialOrders}
      initialConsultations={initialConsultations}
    />
  );
}

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-ink">Pesanan &amp; Konsultasi</h1>
      <Suspense fallback={<p className="text-sm text-muted">Memuat pesanan…</p>}>
        <OrdersContent />
      </Suspense>
    </div>
  );
}
