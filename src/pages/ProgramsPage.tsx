import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ACADEMIC_PROGRAMS, IMAGES, RoutePath } from '../data/usmmaData';

interface ProgramsPageProps {
  onNavigate: (to: RoutePath) => void;
}

type TrackFilter = 'all' | 'engine' | 'deck';

export function ProgramsPage({ onNavigate }: ProgramsPageProps) {
  const [filter, setFilter] = useState<TrackFilter>('all');

  const visiblePrograms =
    filter === 'all' ? ACADEMIC_PROGRAMS : ACADEMIC_PROGRAMS.filter((p) => p.track === filter);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Academics', to: '/academics' },
          { label: 'Programs & Course Catalog' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <div>
            <h1 className="font-headline text-display-md text-light-primary-container">
              Programs &amp; Course Catalog
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-1">
              Filter USMMA&apos;s five ABET- and Middle States-accredited majors by U.S. Coast
              Guard licensing track.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter majors by license track">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'all'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              All 5 Majors
            </button>
            <button
              type="button"
              onClick={() => setFilter('engine')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'engine'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              Engine License
            </button>
            <button
              type="button"
              onClick={() => setFilter('deck')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'deck'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              Deck License
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visiblePrograms.map((prog) => (
            <article
              key={prog.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-label-md text-light-secondary">
                    {prog.license}
                  </span>
                  <span
                    className="material-symbols-outlined text-light-secondary shrink-0"
                    aria-hidden="true"
                  >
                    {prog.icon}
                  </span>
                </div>
                <h2 className="font-headline text-title-lg text-light-primary-container">
                  {prog.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {prog.catalogDesc}
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant font-label text-label-sm text-light-tertiary tabular-nums">
                {prog.credits}
              </div>
            </article>
          ))}
        </div>

        {/* Bland Memorial Library */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mt-gutter-md">
          <div className="lg:col-span-5">
            <AcademyImage
              src={IMAGES.blandLibrary}
              alt="Schuyler Otis Bland Memorial Library at USMMA"
              className="w-full h-72 lg:h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-center gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              Schuyler Otis Bland Memorial Library
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Supporting midshipmen on campus and at sea with maritime archives, technical
              engineering databases, and Registrar course catalog resources.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/admissions/apply')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                Contact the Registrar
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
