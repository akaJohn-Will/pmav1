import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface FleetPageProps {
  onNavigate: (to: RoutePath) => void;
}

type FleetFilter = 'all' | 'training' | 'sailing';

const FLEET_ITEMS = [
  {
    id: 'kings-pointer',
    kicker: '224 FT · TRAINING VESSEL',
    title: 'T/V Kings Pointer',
    desc: 'Primary underway navigation, shiphandling, and engineering training vessel berthed at Mallory Pier for Academy cadets.',
    category: 'training' as const,
  },
  {
    id: 'lifeboats',
    kicker: 'STCW · SMALL CRAFT',
    title: 'Lifeboats & Fast Rescue Craft',
    desc: 'Davit-launched survival craft and fast rescue boats used for USCG Proficiency in Survival Craft (PSC) certification.',
    category: 'training' as const,
  },
  {
    id: 'yocum',
    kicker: 'CROWNINSHIELD PIER',
    title: 'Yocum Sailing Center',
    desc: 'Home to USMMA Dinghy and Offshore Sailing teams, equipped with Club 420s, J/24s, Navy 44s, and waterfront classrooms.',
    category: 'sailing' as const,
  },
];

export function FleetPage({ onNavigate }: FleetPageProps) {
  const [filter, setFilter] = useState<FleetFilter>('all');

  const visibleItems =
    filter === 'all' ? FLEET_ITEMS : FLEET_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Waterfront', to: '/waterfront' },
          { label: 'Our Fleet & Facilities' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              Mallory &amp; Crowninshield Piers · Long Island Sound
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary">
              Our Fleet &amp; Waterfront Facilities
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Located on Little Neck Bay and Long Island Sound, the Kings Point Waterfront operates
              training vessels, small craft, and the Yocum Sailing Center for hands-on seamanship
              and intercollegiate competition.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AcademyImage
              src={IMAGES.malloryPier}
              alt="Training vessels docked at Mallory Pier at Kings Point"
              className="w-full h-64 object-cover rounded-md border-2 border-academy-gold shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter waterfront fleet">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              All Vessels &amp; Piers
            </button>
            <button
              type="button"
              onClick={() => setFilter('training')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'training'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              Training Vessels
            </button>
            <button
              type="button"
              onClick={() => setFilter('sailing')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'sailing'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              Yocum Sailing Center
            </button>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/waterfront')}
            className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer"
          >
            Back to Waterfront Overview
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <span
                className={`font-mono text-label-md ${
                  item.category === 'sailing' ? 'text-light-tertiary' : 'text-light-secondary'
                }`}
              >
                {item.kicker}
              </span>
              <h2 className="font-headline text-title-lg text-light-primary-container">
                {item.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
