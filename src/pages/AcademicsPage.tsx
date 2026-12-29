import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  ACADEMIC_DEPARTMENTS,
  FOUR_YEAR_PROGRESSION,
  IMAGES,
  RoutePath,
} from '../data/usmmaData';

interface AcademicsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const ACADEMICS_STATS = [
  { value: '5', label: 'Core Programs' },
  { value: '13:1', label: 'Student-to-Faculty Ratio' },
  { value: '40+', label: 'Student Organizations' },
  { value: '135', label: 'Faculty Members' },
  { value: '24', label: 'Average Class Size' },
];

export function AcademicsPage({ onNavigate }: AcademicsPageProps) {
  const [tab, setTab] = useState<'departments' | 'progression'>('departments');

  return (
    <div className="page-enter">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Academics' }]} onNavigate={onNavigate} />

      {/* Hero */}
      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container">Academics</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              The Academy&apos;s four-year program centers on a regimental system that instills
              traits of leadership, discipline, and dedication required for a career at sea,
              maritime employment ashore, and serving as a commissioned officer in the U.S. Armed
              Forces.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Accredited by the Middle States Commission on Higher Education, USMMA&apos;s Regiment
              of Midshipmen numbers approximately 950 young men and women representing every state
              of the Union.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/academics/programs')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                Explore Programs &amp; Course Catalog
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <AcademyImage
              src={IMAGES.bridgeSimulator}
              alt="Midshipmen working on a maritime bridge simulator"
              className="w-full h-80 object-cover rounded-md border border-light-outline-variant shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Departments & Four-Year Progression Tabs */}
      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <h2 className="font-headline text-headline-lg text-light-primary-container">
            Academic Departments &amp; Curriculum
          </h2>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Academics view">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'departments'}
              onClick={() => setTab('departments')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'departments'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              Academic Departments (7)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'progression'}
              onClick={() => setTab('progression')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'progression'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              Four-Year Progression
            </button>
          </div>
        </div>

        {tab === 'departments' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {ACADEMIC_DEPARTMENTS.map((dept) => (
              <article
                key={dept.name}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <h3 className="font-headline text-title-lg text-light-primary-container">
                  {dept.name}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{dept.desc}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {FOUR_YEAR_PROGRESSION.map((stage, i) => (
              <article
                key={stage.year}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-mono text-label-md text-light-secondary tabular-nums">
                  Phase {i + 1}
                </span>
                <h3 className="font-headline text-title-lg text-light-primary-container">
                  {stage.year}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{stage.desc}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Stats */}
      <section className="py-section-lg bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-2 md:grid-cols-5 gap-gutter-lg text-center">
          {ACADEMICS_STATS.map((stat) => (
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
