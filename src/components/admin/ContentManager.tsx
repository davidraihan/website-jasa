'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import type { FaqItem, PortfolioItem, Service } from '@/types';
import { cn } from '@/lib/cn';

interface ContentManagerProps {
  initialServices: Service[];
  initialPortfolio: PortfolioItem[];
  initialFaqs: FaqItem[];
}

type ContentTab = 'services' | 'portfolio' | 'faqs';

export function ContentManager({
  initialServices,
  initialPortfolio,
  initialFaqs,
}: ContentManagerProps) {
  const router = useRouter();
  const [tab, setTab] = useState<ContentTab>('services');
  const [services, setServices] = useState(initialServices);
  const [portfolio, setPortfolio] = useState(initialPortfolio);
  const [faqs, setFaqs] = useState(initialFaqs);
  const [feedback, setFeedback] = useState<string | null>(null);

  // New Service form
  const [svcTitle, setSvcTitle] = useState('');
  const [svcSummary, setSvcSummary] = useState('');
  const [svcIdealFor, setSvcIdealFor] = useState('');
  const [svcDeliverables, setSvcDeliverables] = useState('');

  // New Portfolio form
  const [portTitle, setPortTitle] = useState('');
  const [portCategory, setPortCategory] = useState('');
  const [portSummary, setPortSummary] = useState('');
  const [portTags, setPortTags] = useState('');
  const [portLayout, setPortLayout] = useState<'hero' | 'catalog' | 'article'>('hero');

  // New FAQ form
  const [faqQ, setFaqQ] = useState('');
  const [faqA, setFaqA] = useState('');

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const deliverables = svcDeliverables.split('\n').map((s) => s.trim()).filter(Boolean);
    const res = await fetch('/api/admin/content/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: svcTitle,
        summary: svcSummary,
        idealFor: svcIdealFor,
        deliverables,
      }),
    });
    const result = await res.json();
    if (res.ok && result.ok) {
      setServices((prev) => [
        ...prev,
        { id: result.id, title: svcTitle, summary: svcSummary, idealFor: svcIdealFor, deliverables },
      ]);
      setSvcTitle('');
      setSvcSummary('');
      setSvcIdealFor('');
      setSvcDeliverables('');
      setFeedback('Layanan ditambahkan.');
      router.refresh();
    } else {
      setFeedback(result.message || 'Gagal menambah layanan.');
    }
  };

  const handleCreatePortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const tags = portTags.split(',').map((s) => s.trim()).filter(Boolean);
    const res = await fetch('/api/admin/content/portfolio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: portTitle,
        category: portCategory,
        summary: portSummary,
        tags,
        layout: portLayout,
      }),
    });
    const result = await res.json();
    if (res.ok && result.ok) {
      setPortfolio((prev) => [
        ...prev,
        {
          id: result.id,
          title: portTitle,
          category: portCategory,
          summary: portSummary,
          tags,
          layout: portLayout,
          isSample: false,
        },
      ]);
      setPortTitle('');
      setPortCategory('');
      setPortSummary('');
      setPortTags('');
      setFeedback('Portofolio ditambahkan.');
      router.refresh();
    } else {
      setFeedback(result.message || 'Gagal menambah portofolio.');
    }
  };

  const handleCreateFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/admin/content/faqs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: faqQ, answer: faqA }),
    });
    const result = await res.json();
    if (res.ok && result.ok) {
      setFaqs((prev) => [...prev, { id: result.id, question: faqQ, answer: faqA }]);
      setFaqQ('');
      setFaqA('');
      setFeedback('FAQ ditambahkan.');
      router.refresh();
    } else {
      setFeedback(result.message || 'Gagal menambah FAQ.');
    }
  };

  const handleSaveFaq = async (faq: FaqItem) => {
    setFeedback(null);
    const res = await fetch('/api/admin/content/faqs', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(faq),
    });
    if (res.ok) {
      setFeedback('FAQ disimpan.');
      router.refresh();
    }
  };

  const handleDelete = async (type: ContentTab, id: string) => {
    setFeedback(null);
    const res = await fetch(`/api/admin/content/${type}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      if (type === 'services') setServices((prev) => prev.filter((s) => s.id !== id));
      if (type === 'portfolio') setPortfolio((prev) => prev.filter((p) => p.id !== id));
      if (type === 'faqs') setFaqs((prev) => prev.filter((f) => f.id !== id));
      setFeedback('Item dihapus.');
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Jenis konten" className="inline-flex rounded-control bg-mist p-1">
        {(['services', 'portfolio', 'faqs'] as const).map((key) => {
          const labels = {
            services: `Layanan (${services.length})`,
            portfolio: `Portofolio (${portfolio.length})`,
            faqs: `FAQ (${faqs.length})`,
          };
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                'min-h-10 rounded-control px-4 text-sm font-semibold transition-colors',
                tab === key ? 'bg-white text-ink shadow-xs' : 'text-muted hover:text-ink',
              )}
            >
              {labels[key]}
            </button>
          );
        })}
      </div>

      {feedback && (
        <p role="status" aria-live="polite" className="rounded-control border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink">
          {feedback}
        </p>
      )}

      {tab === 'services' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            {services.map((svc) => (
              <div key={svc.id} className="rounded-panel border border-line bg-white p-5 flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-ink">{svc.title}</h2>
                  <p className="mt-1 text-sm text-muted">{svc.summary}</p>
                  <p className="mt-2 text-xs text-ink">
                    <strong>Cocok untuk:</strong> {svc.idealFor}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete('services', svc.id)}
                  aria-label={`Hapus ${svc.title}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-muted hover:bg-red-50 hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleCreateService} className="lg:col-span-5 rounded-panel border border-line bg-white p-5 space-y-4 h-fit">
            <h2 className="font-display text-lg font-bold text-ink">Tambah layanan</h2>
            <div>
              <label htmlFor="svc-title" className="block text-xs font-semibold text-ink">Judul layanan</label>
              <input id="svc-title" required value={svcTitle} onChange={(e) => setSvcTitle(e.target.value)} className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink" />
            </div>
            <div>
              <label htmlFor="svc-summary" className="block text-xs font-semibold text-ink">Ringkasan</label>
              <textarea id="svc-summary" required rows={2} value={svcSummary} onChange={(e) => setSvcSummary(e.target.value)} className="mt-1 w-full rounded-control border border-muted/70 p-2.5 text-sm text-ink" />
            </div>
            <div>
              <label htmlFor="svc-ideal" className="block text-xs font-semibold text-ink">Cocok untuk</label>
              <input id="svc-ideal" required value={svcIdealFor} onChange={(e) => setSvcIdealFor(e.target.value)} className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink" />
            </div>
            <div>
              <label htmlFor="svc-deliv" className="block text-xs font-semibold text-ink">Hasil yang diterima (1 poin/baris)</label>
              <textarea id="svc-deliv" required rows={3} value={svcDeliverables} onChange={(e) => setSvcDeliverables(e.target.value)} className="mt-1 w-full rounded-control border border-muted/70 p-2.5 text-sm text-ink" />
            </div>
            <button type="submit" className="min-h-10 w-full rounded-control bg-signal px-4 text-sm font-semibold text-ink hover:bg-signal-soft">
              Tambah layanan
            </button>
          </form>
        </div>
      )}

      {tab === 'portfolio' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            {portfolio.map((item) => (
              <div key={item.id} className="rounded-panel border border-line bg-white p-5 flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blueprint">{item.category}</span>
                  <h2 className="mt-1 font-display text-lg font-bold text-ink">{item.title}</h2>
                  <p className="mt-1 text-sm text-muted">{item.summary}</p>
                  <p className="mt-2 text-xs text-muted">Tag: {item.tags.join(', ')}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete('portfolio', item.id)}
                  aria-label={`Hapus ${item.title}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-muted hover:bg-red-50 hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleCreatePortfolio} className="lg:col-span-5 rounded-panel border border-line bg-white p-5 space-y-4 h-fit">
            <h2 className="font-display text-lg font-bold text-ink">Tambah portofolio</h2>
            <div>
              <label htmlFor="port-title" className="block text-xs font-semibold text-ink">Judul proyek</label>
              <input id="port-title" required value={portTitle} onChange={(e) => setPortTitle(e.target.value)} className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink" />
            </div>
            <div>
              <label htmlFor="port-cat" className="block text-xs font-semibold text-ink">Kategori</label>
              <input id="port-cat" required value={portCategory} onChange={(e) => setPortCategory(e.target.value)} className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink" />
            </div>
            <div>
              <label htmlFor="port-sum" className="block text-xs font-semibold text-ink">Ringkasan</label>
              <textarea id="port-sum" required rows={2} value={portSummary} onChange={(e) => setPortSummary(e.target.value)} className="mt-1 w-full rounded-control border border-muted/70 p-2.5 text-sm text-ink" />
            </div>
            <div>
              <label htmlFor="port-tags" className="block text-xs font-semibold text-ink">Tag (pisahkan koma)</label>
              <input id="port-tags" required value={portTags} onChange={(e) => setPortTags(e.target.value)} className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink" />
            </div>
            <div>
              <label htmlFor="port-layout" className="block text-xs font-semibold text-ink">Tata letak pratinjau</label>
              <select id="port-layout" value={portLayout} onChange={(e) => setPortLayout(e.target.value as 'hero' | 'catalog' | 'article')} className="mt-1 min-h-10 w-full rounded-control border border-muted/70 bg-white px-3 text-sm text-ink">
                <option value="hero">Hero</option>
                <option value="catalog">Katalog</option>
                <option value="article">Artikel</option>
              </select>
            </div>
            <button type="submit" className="min-h-10 w-full rounded-control bg-signal px-4 text-sm font-semibold text-ink hover:bg-signal-soft">
              Tambah portofolio
            </button>
          </form>
        </div>
      )}

      {tab === 'faqs' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.id} className="rounded-panel border border-line bg-white p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <input
                    aria-label="Pertanyaan FAQ"
                    value={faq.question}
                    onChange={(e) =>
                      setFaqs((prev) =>
                        prev.map((f) => (f.id === faq.id ? { ...f, question: e.target.value } : f)),
                      )
                    }
                    className="min-h-9 w-full rounded-control border border-line px-2.5 text-sm font-semibold text-ink"
                  />
                  <button
                    type="button"
                    onClick={() => handleDelete('faqs', faq.id)}
                    aria-label={`Hapus ${faq.question}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-muted hover:bg-red-50 hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  aria-label="Jawaban FAQ"
                  rows={2}
                  value={faq.answer}
                  onChange={(e) =>
                    setFaqs((prev) =>
                      prev.map((f) => (f.id === faq.id ? { ...f, answer: e.target.value } : f)),
                    )
                  }
                  className="w-full rounded-control border border-line p-2.5 text-sm text-muted"
                />
                <button
                  type="button"
                  onClick={() => handleSaveFaq(faq)}
                  className="inline-flex min-h-9 items-center rounded-control border border-line px-3 text-xs font-semibold text-ink hover:bg-mist"
                >
                  Simpan FAQ
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleCreateFaq} className="lg:col-span-5 rounded-panel border border-line bg-white p-5 space-y-4 h-fit">
            <h2 className="font-display text-lg font-bold text-ink">Tambah FAQ</h2>
            <div>
              <label htmlFor="faq-q" className="block text-xs font-semibold text-ink">Pertanyaan</label>
              <input id="faq-q" required value={faqQ} onChange={(e) => setFaqQ(e.target.value)} className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink" />
            </div>
            <div>
              <label htmlFor="faq-a" className="block text-xs font-semibold text-ink">Jawaban</label>
              <textarea id="faq-a" required rows={4} value={faqA} onChange={(e) => setFaqA(e.target.value)} className="mt-1 w-full rounded-control border border-muted/70 p-2.5 text-sm text-ink" />
            </div>
            <button type="submit" className="min-h-10 w-full rounded-control bg-signal px-4 text-sm font-semibold text-ink hover:bg-signal-soft">
              Tambah FAQ
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
