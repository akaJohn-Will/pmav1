import { RoutePath } from '../data/usmmaData';

interface PreFooterCtaProps {
  onNavigate: (to: RoutePath) => void;
}

export function PreFooterCta({ onNavigate }: PreFooterCtaProps) {
  return (
    <section className="py-section bg-light-secondary text-light-on-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
        <h2 className="font-headline text-headline-md text-light-on-secondary text-center md:text-left">
          Now accepting applications for the Class of 2031
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('/admissions/apply')}
            className="px-gutter-lg py-3 rounded-sm bg-light-surface-container-lowest text-light-primary-container hover:bg-light-surface-container font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap"
          >
            Request Information
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/admissions/steps')}
            className="px-gutter-lg py-3 rounded-sm bg-academy-gold text-light-primary hover:bg-academy-gold-soft font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap"
          >
            Apply Today
          </button>
        </div>
      </div>
    </section>
  );
}
