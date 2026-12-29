import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface WaterfrontPageProps {
  onNavigate: (to: RoutePath) => void;
}

const WATERFRONT_STATS = [
  { value: '17', label: 'National Championship Titles' },
  { value: '2', label: 'Olympians' },
  { value: '9', label: 'Power Squadron Vessels' },
  { value: '75', label: 'Year Tradition of Excellence' },
];

export function WaterfrontPage({ onNavigate }: WaterfrontPageProps) {
  return (
    <div className="page-enter">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Waterfront' }]} onNavigate={onNavigate} />

      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container">Waterfront</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              The USMMA Waterfront develops midshipmen into maritime leaders through its expansive
              training fleet, the Yocum Sailing Center, Mallory Pier, and Crowninshield
              Pier—continuing a 75-year tradition of hands-on vessel operations and STCW lifesaving
              training.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/waterfront/fleet')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                Explore Our Fleet &amp; Facilities
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <AcademyImage
              src={IMAGES.malloryPier}
              alt="Training vessels docked at Mallory Pier at Kings Point"
              className="w-full h-80 object-cover rounded-md border border-light-outline-variant shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="py-section-lg bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary-container">
              T/V Kings Pointer
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Flagship training vessel moored at Mallory Pier for shiphandling, navigation, and
              engineering labs.
            </p>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Yocum Sailing Center
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Home base for Varsity Rowing, Dinghy Sailing, and Offshore Sailing overlooking Little
              Neck Bay.
            </p>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary-container">
              STCW Cold-Water Training
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Hands-on surface rescue swim and lifesaving exercises fulfilling STCW mariner
              certifications.
            </p>
          </article>
        </div>
      </section>

      <section className="py-section-lg bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-2 md:grid-cols-4 gap-gutter-lg text-center">
          {WATERFRONT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-gutter-md bg-light-primary rounded-md border border-light-secondary flex flex-col gap-1"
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
