import { Fragment } from 'react';
import { RoutePath } from '../data/usmmaData';

export interface BreadcrumbItem {
  label: string;
  to?: RoutePath;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate: (to: RoutePath) => void;
}

export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <div className="bg-light-surface-container-low border-b border-light-outline-variant">
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-3 flex flex-wrap items-center gap-gutter-sm"
      >
        {items.map((item, idx) => (
          <Fragment key={item.label}>
            {idx > 0 && (
              <span
                className="material-symbols-outlined text-label-md text-light-on-surface-variant"
                aria-hidden="true"
              >
                chevron_right
              </span>
            )}
            {item.to ? (
              <button
                type="button"
                onClick={() => onNavigate(item.to!)}
                className="text-light-secondary hover:underline font-label text-label-md cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ) : (
              <span className="font-label text-label-md text-light-on-surface">{item.label}</span>
            )}
          </Fragment>
        ))}
      </nav>
    </div>
  );
}
