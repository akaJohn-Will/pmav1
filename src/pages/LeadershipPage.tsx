import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface LeadershipPageProps {
  onNavigate: (to: RoutePath) => void;
}

type SectionFilter = 'all' | 'leadership' | 'history' | 'museum';

const LEADERSHIP_CARDS = [
  {
    kicker: 'Superintendent',
    title: 'Office of the Superintendent',
    desc: 'Leads all academic, regimental, athletic, and Sea Year operations at Kings Point under the U.S. Maritime Administration (MARAD).',
  },
  {
    kicker: 'Academic Affairs',
    title: 'Provost & Academic Dean',
    desc: 'Oversees five ABET- and MSCHE-accredited Bachelor of Science programs, USCG licensing standards, and the Bland Memorial Library.',
  },
  {
    kicker: 'Regiment of Midshipmen',
    title: 'Commandant of Midshipmen',
    desc: 'Directs the Regiment of Midshipmen, Honor Board, Indoctrination (INDOC), and officer leadership development across all four classes.',
  },
];

const ACCREDITATION_ITEMS = [
  'Middle States Commission on Higher Education (MSCHE)',
  'ABET Engineering Accreditation Commission (Marine Engineering Systems & Shipyard Management)',
  'U.S. Coast Guard (USCG) & STCW Officer Licensing Approval',
  'Board of Visitors & Advisory Board Oversight',
];

export function LeadershipPage({ onNavigate }: LeadershipPageProps) {
  const [filter, setFilter] = useState<SectionFilter>('all');

  const tabs: { id: SectionFilter; label: string }[] = [
    { id: 'all', label: 'All Sections' },
    { id: 'leadership', label: 'Campus Leadership' },
    { id: 'history', label: 'History & Battle Standard' },
    { id: 'museum', label: 'Merchant Marine Museum' },
  ];

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Leadership & History' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="bg-light-primary text-light-on-primary py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-md">
          <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
            Governance, Heritage &amp; Museum
          </span>
          <h1 className="font-headline text-display-md text-light-on-primary">
            Leadership, History &amp; Accreditation
          </h1>
          <p className="font-body text-body-lg text-light-on-primary-container max-w-3xl text-pretty">
            Dedicated on September 30, 1943, by President Franklin D. Roosevelt, Kings Point stands
            as one of the five United States federal service academies, governed under the U.S.
            Department of Transportation and the Maritime Administration (MARAD).
          </p>
        </div>
      </section>

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter leadership and history sections">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer"
          >
            Back to About Overview
          </button>
        </div>

        {(filter === 'all' || filter === 'leadership') && (
          <div className="flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              Executive &amp; Campus Leadership
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {LEADERSHIP_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
                    {card.kicker}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-primary-container">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {card.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'history') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg text-light-primary-container">
                  The Battle Standard &amp; Academy Heritage
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  USMMA is the only federal service academy authorized to carry a Battle Standard as
                  part of its Color Guard—honoring the 142 Cadet-Midshipmen who gave their lives in
                  service during World War II.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                  <div className="font-headline text-display-md text-academy-gold tabular-nums">
                    1943
                  </div>
                  <div className="font-body text-body-sm text-light-on-primary-container">
                    Dedicated by FDR at Kings Point
                  </div>
                </div>
                <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                  <div className="font-headline text-display-md text-academy-gold tabular-nums">
                    142
                  </div>
                  <div className="font-body text-body-sm text-light-on-primary-container">
                    Acres on Long Island Sound
                  </div>
                </div>
                <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                  <div className="font-headline text-headline-lg text-academy-gold">MSCHE</div>
                  <div className="font-body text-body-sm text-light-on-primary-container">
                    Middle States &amp; ABET Accredited
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-md text-light-primary-container">
                Accreditation &amp; Governance
              </h3>
              <ul className="flex flex-col divide-y divide-light-outline-variant">
                {ACCREDITATION_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="py-3 flex items-start gap-3 font-body text-body-md text-light-on-surface"
                  >
                    <span
                      className="material-symbols-outlined text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      verified
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'museum') && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5">
              <AcademyImage
                src={IMAGES.barstowMansion}
                alt="American Merchant Marine Museum at Barstow Mansion, Kings Point"
                className="w-full h-72 lg:h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-center gap-gutter-md">
              <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
                Barstow Mansion · Open to Visitors
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                American Merchant Marine Museum
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Housed in the historic Barstow Mansion on the Kings Point campus, the museum
                preserves ship models, navigation instruments, and maritime artifacts honoring
                American merchant mariners.
              </p>
              <div className="pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('/admissions/apply')}
                  className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary transition-colors font-label text-label-lg cursor-pointer"
                >
                  Plan a Campus Visit
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
