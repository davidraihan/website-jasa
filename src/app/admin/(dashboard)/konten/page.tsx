import { getFaqs, getPortfolioItems, getServices } from '@/lib/store-data';
import { ContentManager } from '@/components/admin/ContentManager';

export default async function AdminContentPage() {
  const [services, portfolio, faqs] = await Promise.all([
    getServices(),
    getPortfolioItems(),
    getFaqs(),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-ink">Konten Website</h1>
      <ContentManager
        initialServices={services}
        initialPortfolio={portfolio}
        initialFaqs={faqs}
      />
    </div>
  );
}
