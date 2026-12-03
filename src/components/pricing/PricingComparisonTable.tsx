import { Fragment } from 'react';
import { Check, Minus } from 'lucide-react';
import type { PricingPackage, ComparisonRow } from '@/types';

interface PricingComparisonTableProps {
  packages: PricingPackage[];
  rows: ComparisonRow[];
}

export function PricingComparisonTable({
  packages,
  rows,
}: PricingComparisonTableProps) {
  // Group rows by their group name
  const groups = rows.reduce<Record<string, ComparisonRow[]>>((acc, row) => {
    if (!acc[row.group]) {
      acc[row.group] = [];
    }
    acc[row.group].push(row);
    return acc;
  }, {});

  return (
    <div
      role="region"
      aria-label="Tabel perbandingan paket"
      tabIndex={0}
      className="overflow-x-auto rounded-panel border border-line bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
    >
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">
          Tabel perbandingan detail fitur paket website Starter, Kreator & Olshop, dan Organisasi & Pro
        </caption>
        <thead>
          <tr className="border-b-2 border-line bg-mist">
            <th
              scope="col"
              className="sticky left-0 z-20 bg-mist px-4 py-4 font-display font-semibold text-ink"
            >
              Fitur & Layanan
            </th>
            {packages.map((pkg) => (
              <th
                key={pkg.id}
                scope="col"
                className="px-4 py-4 font-display font-semibold text-ink text-center"
              >
                {pkg.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Object.entries(groups).map(([groupName, groupRows]) => (
            <Fragment key={`group-${groupName}`}>
              <tr className="border-b border-line bg-mist/40">
                <th
                  scope="colgroup"
                  colSpan={4}
                  className="px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-blueprint"
                >
                  {groupName}
                </th>
              </tr>
              {groupRows.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-line transition-colors hover:bg-mist/20"
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-white px-4 py-3.5 font-medium text-ink"
                  >
                    {row.label}
                  </th>
                  {row.values.map((val, idx) => (
                    <td
                      key={`${row.label}-${idx}`}
                      className="px-4 py-3.5 text-center text-muted"
                    >
                      {typeof val === 'boolean' ? (
                        val ? (
                          <span className="inline-flex items-center justify-center text-blueprint">
                            <Check className="h-5 w-5" aria-hidden="true" />
                            <span className="sr-only">Termasuk</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center text-muted/60">
                            <Minus className="h-4 w-4" aria-hidden="true" />
                            <span className="sr-only">Tidak termasuk</span>
                          </span>
                        )
                      ) : (
                        <span className="text-ink font-medium">{val}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
