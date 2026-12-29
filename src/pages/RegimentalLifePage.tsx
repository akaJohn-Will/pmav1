import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { DAILY_SCHEDULE, IMAGES, RoutePath } from '../data/usmmaData';

interface RegimentalLifePageProps {
  onNavigate: (to: RoutePath) => void;
}

type InfoSection = 'schedule' | 'barracks' | 'uniforms' | 'clubs' | 'health';

const SECTION_DETAILS: Record<
  Exclude<InfoSection, 'schedule'>,
  { title: string; body: string; highlights: string[] }
> = {
  barracks: {
    title: 'Barracks Life & Regimental Companies',
    body: 'Midshipmen live in residence halls organized into regimental companies, building accountability, peer mentorship, and watchstanding discipline throughout the academic year.',
    highlights: [
      'Company-level leadership hierarchy from Plebe to First Class officers',
      'Room inspections and morning colors formations on Barney Square',
      '24/7 duty watchstanding rotating across company squads',
    ],
  },
  uniforms: {
    title: 'Midshipman Uniforms',
    body: 'Uniforms signify membership in the U.S. Merchant Marine Academy Regiment of Midshipmen and reflect daily duty assignments, formal reviews, and seasonal inspections.',
    highlights: [
      'Service Dress Blue & White for formal formations and ceremonies',
      'Operational khakis and coveralls for engineering labs and waterfront duty',
      'Athletic and physical training gear issued during Indoctrination (INDOC)',
    ],
  },
  clubs: {
    title: 'Clubs & Activities (40+)',
    body: 'More than forty registered student organizations support midshipmen interests spanning professional maritime societies, music ensembles, robotics, and community service.',
    highlights: [
      'Regimental Band, Fanfare Trumpets, and Color Guard',
      'Society of Naval Architects and Marine Engineers (SNAME)',
      'Outing Club, Robotics, Drill Team, and Cultural Heritage Associations',
    ],
  },
  health: {
    title: 'Health & Public Safety',
    body: 'Patten Clinic, counseling services, and campus public safety personnel provide comprehensive medical readiness and 24-hour support for the entire Regiment.',
    highlights: [
      'Patten Health Clinic with Coast Guard mariner medical clearance support',
      '24/7 Midshipman Watch Officer and Kings Point Public Safety',
      'Academic Center for Excellence and peer tutoring programs',
    ],
  },
};

export function RegimentalLifePage({ onNavigate }: RegimentalLifePageProps) {
  const [active, setActive] = useState<InfoSection>('schedule');

  const navItems: { id: InfoSection; label: string }[] = [
    { id: 'schedule', label: 'Daily Schedule' },
    { id: 'barracks', label: 'Barracks Life' },
    { id: 'uniforms', label: 'Midshipman Uniforms' },
    { id: 'clubs', label: 'Clubs & Activities (40+)' },
    { id: 'health', label: 'Health & Public Safety' },
  ];

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Regimental Life' }]}
        onNavigate={onNavigate}
      />

      {/* Hero */}
      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container">
              Regimental Life
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Midshipmen follow a structured regimental routine organized into companies. Beginning
              with Indoctrination (INDOC) on Barney Square, candidates progress through Plebe,
              Third Class, Second Class, and First Class ranks anchored in Courage, Respect,
              Integrity, and Service.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/regimental-life/honor-board')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-all duration-300 cursor-pointer"
              >
                Explore Honor Board &amp; Regiment
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 group">
            <div className="overflow-hidden rounded-md border border-light-outline-variant shadow-sm">
              <AcademyImage
                src={IMAGES.regimentalParade}
                alt="Regiment of Midshipmen in formation"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-primary-container border-b border-light-outline-variant pb-2">
            In This Section
          </h2>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className={`text-left px-2.5 py-2 rounded-sm transition-colors cursor-pointer ${
                  active === item.id
                    ? 'bg-light-surface-container text-light-primary-container font-label text-label-md'
                    : 'text-light-on-surface hover:bg-light-surface-container font-body text-body-sm'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('/regimental-life/honor-board')}
              className="text-left px-2.5 py-2 rounded-sm text-light-secondary hover:bg-light-surface-container font-label text-label-md cursor-pointer mt-1 border-t border-light-outline-variant pt-3"
            >
              Honor Board &amp; Organizations →
            </button>
          </nav>
        </aside>

        <div className="lg:col-span-9 flex flex-col gap-gutter-md">
          {active === 'schedule' ? (
            <>
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                Midshipman Daily Schedule
              </h2>
              <div className="overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-light-primary-container text-light-on-primary">
                      <th className="px-gutter-lg py-3 font-label text-label-lg w-44">Time</th>
                      <th className="px-gutter-lg py-3 font-label text-label-lg">
                        Task / Formation
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {DAILY_SCHEDULE.map((row) => (
                      <tr key={row.time} className="hover:bg-light-surface-container-low">
                        <td className="px-gutter-lg py-3 font-mono text-mono-md text-light-primary-container tabular-nums">
                          {row.time}
                        </td>
                        <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface">
                          {row.task}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                {SECTION_DETAILS[active].title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {SECTION_DETAILS[active].body}
              </p>
              <ul className="flex flex-col divide-y divide-light-outline-variant pt-2">
                {SECTION_DETAILS[active].highlights.map((h) => (
                  <li
                    key={h}
                    className="py-3 flex items-start gap-3 font-body text-body-md text-light-on-surface"
                  >
                    <span
                      className="material-symbols-outlined text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
