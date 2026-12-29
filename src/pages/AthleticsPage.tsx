import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface AthleticsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const ATHLETICS_STATS = [
  { value: '60%', label: 'Midshipmen in Varsity Athletics' },
  { value: '33', label: 'Conference Championships Since 2020' },
  { value: '32', label: 'All-Americans Since 2020' },
  { value: '20+', label: 'Sports & Club Offerings' },
  { value: '6', label: 'Athletic Facilities' },
];

export function AthleticsPage({ onNavigate }: AthleticsPageProps) {
  return (
    <div>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Athletics' }]} onNavigate={onNavigate} />

      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container">Athletics</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Athletics serves as one of the four developmental pillars at the United States
              Merchant Marine Academy. Competition builds the leadership, management, and teamwork
              skills of midshipmen across 19 NCAA Division III varsity programs, competitive
              waterfront teams, and club sports.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/athletics/mariners-sports')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-all duration-300 cursor-pointer"
              >
                Explore Mariners Varsity &amp; Club Sports
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 group">
            <div className="overflow-hidden rounded-md border border-light-outline-variant shadow-sm">
              <AcademyImage
                src={IMAGES.athleticsSailing}
                alt="USMMA Mariners Sailing Team"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      <ScrollReveal>
        <section className="py-section-lg bg-light-surface-container-low border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <button
              type="button"
              onClick={() => onNavigate('/athletics/mariners-sports')}
              className="text-left h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <h2 className="font-headline text-title-lg text-light-primary-container">
                NCAA Division III Varsity (19)
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Baseball, Men&apos;s &amp; Women&apos;s Basketball, Cross Country, Football,
                Lacrosse, Soccer, Swimming &amp; Diving, Track &amp; Field, Men&apos;s Tennis,
                Wrestling, and Volleyball.
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/athletics/mariners-sports')}
              className="text-left h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <h2 className="font-headline text-title-lg text-light-primary-container">
                Competitive Waterfront Sports
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Dinghy Sailing, Offshore Sailing, Men&apos;s Crew, and Women&apos;s Crew operating
                from the Yocum Sailing Center overlooking Little Neck Bay.
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/waterfront/fleet')}
              className="text-left h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <h2 className="font-headline text-title-lg text-light-primary-container">
                Athletic Facilities
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                O&apos;Hara Hall (Olympic pool, gymnasium, wrestling room), Outdoor Turf &amp; Track
                Complexes, and Yocum Sailing Center.
              </p>
            </button>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="py-section-lg bg-light-primary-container text-light-on-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-2 md:grid-cols-5 gap-gutter-lg text-center">
            {ATHLETICS_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-gutter-md bg-light-primary rounded-md border border-light-secondary flex flex-col gap-1 transition-all duration-300 hover:border-academy-gold"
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
      </ScrollReveal>
    </div>
  );
}
