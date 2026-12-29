import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface AlumniVisitorsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const DIRECTORY_CARDS = [
  {
    id: 'parents',
    kicker: 'PARENTS ASSOCIATION',
    kickerClass: 'text-light-tertiary',
    title: 'Parents Weekend & Chapters',
    desc: "Annual Acceptance Day Parade on Tomb Field, Superintendent's Forum in Ackerman Auditorium, and regional Parents Chapters supporting midshipmen.",
  },
  {
    id: 'alumni',
    kicker: 'BABSON CENTER',
    kickerClass: 'text-light-secondary',
    title: 'Alumni Association & Foundation',
    desc: 'Supports the Regiment of Midshipmen, varsity athletics, INDOC family luncheons, and Homecoming gatherings at Kings Point.',
  },
  {
    id: 'visitors',
    kicker: 'VICKERY GATE · VISITORS',
    kickerClass: 'text-light-secondary',
    title: 'Campus Access & Contact',
    desc: '300 Steamboat Road, Kings Point, NY 11024. Main Switchboard: (516) 726-5800. External Affairs: (516) 726-6048 (M–F, 8:00 AM–4:30 PM ET).',
  },
];

export function AlumniVisitorsPage({ onNavigate }: AlumniVisitorsPageProps) {
  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Alumni, Parents & Visitor Guide' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero */}
      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              Kings Point Community · Campus Services
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary text-balance">
              Alumni, Parents &amp; Visitor Directory
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Resources for Kings Point families, the USMMA Alumni Association &amp; Foundation
              (AAF), Parents Weekend visitors arriving via Vickery Gate, and External Affairs.
            </p>
          </div>
          <div className="lg:col-span-5 group">
            <div className="overflow-hidden rounded-md border-2 border-academy-gold shadow-lg">
              <AcademyImage
                src={IMAGES.alumniVisitorsHero}
                alt="Wiley Hall at the United States Merchant Marine Academy"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Directory & Campus Modernization */}
      <ScrollReveal>
        <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {DIRECTORY_CARDS.map((card) => (
              <article
                key={card.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 hover:border-light-secondary"
              >
                <span className={`font-mono text-label-md ${card.kickerClass}`}>{card.kicker}</span>
                <h2 className="font-headline text-title-lg text-light-primary-container">
                  {card.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{card.desc}</p>
              </article>
            ))}
          </div>

          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-headline-md text-light-primary-container">
                2025 Campus Modernization Plan
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Ongoing federal investments are upgrading academic laboratories, geothermal energy
                systems, barracks, and waterfront training piers across the 142-acre Kings Point
                campus.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about/newsroom')}
              className="px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary transition-all duration-300 shrink-0 font-label text-label-lg cursor-pointer whitespace-nowrap"
            >
              View Campus Updates
            </button>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
