import { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { NEWS_ITEMS, NewsCategory, NewsItem, RoutePath } from '../data/usmmaData';

interface NewsroomPageProps {
  onNavigate: (to: RoutePath) => void;
}

const FILTERS: { id: NewsCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'alumni', label: 'Alumni' },
  { id: 'families', label: 'Parents & Families' },
  { id: 'governance', label: 'Governance' },
];

export function NewsroomPage({ onNavigate }: NewsroomPageProps) {
  const [filter, setFilter] = useState<NewsCategory>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  const visibleNews =
    filter === 'all' ? NEWS_ITEMS : NEWS_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Newsroom & Academy Calendar' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <div>
            <h1 className="font-headline text-display-md text-light-primary-container">
              USMMA Newsroom &amp; Calendar
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-1">
              Official announcements, Board of Visitors notices, and upcoming Kings Point events.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter news by audience">
            {FILTERS.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === btn.id
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleNews.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedArticle(item)}
              className="text-left h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm transition-colors cursor-pointer"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-md text-light-secondary tabular-nums">
                  {item.date}
                </span>
                <h2 className="font-headline text-title-lg text-light-primary-container">
                  {item.title}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.summary}
                </p>
              </div>
              <span className="font-label text-label-sm text-light-secondary pt-2">
                {item.audienceLabel}
              </span>
            </button>
          ))}
        </div>

        {selectedArticle && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
            className="fixed inset-0 z-50 bg-light-primary/60 flex items-center justify-center p-4"
            onClick={() => setSelectedArticle(null)}
          >
            <div
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-xl max-w-2xl w-full p-gutter-xl flex flex-col gap-gutter-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-gutter-md">
                <div>
                  <span className="font-mono text-label-md text-light-secondary tabular-nums">
                    {selectedArticle.date} · {selectedArticle.audienceLabel}
                  </span>
                  <h2
                    id="article-modal-title"
                    className="font-headline text-headline-md text-light-primary-container mt-1"
                  >
                    {selectedArticle.title}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close announcement"
                  onClick={() => setSelectedArticle(null)}
                  className="p-1 rounded-sm hover:bg-light-surface-container text-light-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
                {selectedArticle.fullText}
              </p>
              <div className="flex justify-end pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-gutter-lg py-2.5 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
