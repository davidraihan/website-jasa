import { getAddOns, getPackages } from '@/lib/store-data';
import { PackagesManager } from '@/components/admin/PackagesManager';

export default async function AdminPackagesPage() {
  const [packages, addOns] = await Promise.all([getPackages(), getAddOns()]);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-ink">Paket &amp; Harga</h1>
      <PackagesManager initialPackages={packages} initialAddOns={addOns} />
    </div>
  );
}
