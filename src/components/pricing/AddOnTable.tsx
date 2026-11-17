import type { AddOn } from '@/types';

interface AddOnTableProps {
  items: AddOn[];
}

export function AddOnTable({ items }: AddOnTableProps) {
  return (
    <div
      role="region"
      aria-label="Tabel layanan tambahan dan add-on"
      tabIndex={0}
      className="overflow-x-auto rounded-panel border border-line bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
    >
      <table className="w-full min-w-[540px] border-collapse text-left text-sm">
        <caption className="sr-only">
          Daftar biaya add-on dan layanan tambahan pembuatan website
        </caption>
        <thead>
          <tr className="border-b-2 border-line bg-mist">
            <th scope="col" className="px-4 py-4 font-display font-semibold text-ink">
              Layanan Tambahan
            </th>
            <th scope="col" className="px-4 py-4 font-display font-semibold text-ink">
              Biaya
            </th>
            <th scope="col" className="px-4 py-4 font-display font-semibold text-ink">
              Keterangan
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {items.map((item) => (
            <tr key={item.label} className="transition-colors hover:bg-mist/20">
              <th scope="row" className="px-4 py-3.5 font-medium text-ink">
                {item.label}
              </th>
              <td className="px-4 py-3.5 font-medium text-blueprint whitespace-nowrap">
                {item.price}
              </td>
              <td className="px-4 py-3.5 text-muted">
                {item.note}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
