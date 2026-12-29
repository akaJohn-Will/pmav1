import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface SeaYearPageProps {
  onNavigate: (to: RoutePath) => void;
}

const SEA_YEAR_STATS = [
  { value: '10 – 18', label: 'Average Number of Foreign Countries Visited' },
  { value: '360', label: 'Days of Creditable Sea Service' },
  { value: '8-3-7', label: 'Schedule of Ship Operations & Academic Study' },
];

export function SeaYearPage({ onNavigate }: SeaYearPageProps) {
  return (
    <div className="page-enter">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Sea Year' }]} onNavigate={onNavigate} />

      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container text-balance">
              Sea Year — The World is Our Campus
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              During sophomore and junior years, midshipmen are assigned to operating U.S.-flag
              merchant vessels to traverse the trade routes of the Seven Seas—working at everything
              from cargo loading and navigation to engine repair and ship maintenance. Dating back
              to 1942, Sea Year gives every midshipman firsthand experience in the mariner&apos;s
              environment while visiting an average of 18 foreign countries.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/sea-year/vessels')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                Explore Vessels, Schedule &amp; Life at Sea
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <AcademyImage
              src={IMAGES.seaYearVessel}
              alt="Commercial vessel underway during Sea Year"
              className="w-full h-80 object-cover rounded-md border border-light-outline-variant shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="py-section-lg bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg text-center">
          {SEA_YEAR_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-gutter-lg bg-light-primary rounded-md border border-light-secondary flex flex-col gap-1"
            >
              <span className="font-headline text-display-md text-academy-gold tabular-nums">
                {stat.value}
              </span>
              <span className="font-body text-body-sm text-light-on-primary-container">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
