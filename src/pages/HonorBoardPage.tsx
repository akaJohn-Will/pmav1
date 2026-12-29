import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface HonorBoardPageProps {
  onNavigate: (to: RoutePath) => void;
}

type RegFilter = 'all' | 'honor' | 'orgs';

const PILLAR_CARDS = [
  {
    id: 'honor-board',
    category: 'honor' as const,
    kicker: 'HONOR CONCEPT',
    kickerClass: 'text-light-tertiary',
    title: 'The Regimental Honor Board',
    desc: 'Midshipman-led board overseeing honor education, Company Honor Board Chairmen (CHBC), investigations, and 11-member formal hearings.',
  },
  {
    id: 'color-guard',
    category: 'orgs' as const,
    kicker: 'CEREMONIAL & PRECISION',
    kickerClass: 'text-light-secondary',
    title: 'Color Guard & Drill Team',
    desc: "Carries the Nation's Colors and the USMMA Battle Standard—the only federal service academy authorized to bear a Battle Standard.",
  },
  {
    id: 'ems-band',
    category: 'orgs' as const,
    kicker: 'CAMPUS & REGIMENT',
    kickerClass: 'text-light-secondary',
    title: 'EMS Squad & Regimental Band',
    desc: 'Midshipman Emergency Medical Services (EMS) provides 24/7 campus response, while the Regimental Band performs at parades and national events.',
  },
];

export function HonorBoardPage({ onNavigate }: HonorBoardPageProps) {
  const [filter, setFilter] = useState<RegFilter>('all');

  const visibleCards =
    filter === 'all' ? PILLAR_CARDS : PILLAR_CARDS.filter((card) => card.category === filter);

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Regimental Life', to: '/regimental-life' },
          { label: 'Honor Board & Regiment' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero */}
      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              Integrity · Courage · Respect · Service
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary text-balance">
              Honor Board, Leadership &amp; Regimental Organizations
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Every Cadet-Midshipman signs the USMMA Honor Oath: &ldquo;A Midshipman will not lie,
              cheat, or steal.&rdquo; The Midshipman-led Honor Board and Regimental Staff uphold
              these standards across all companies and Sea Year assignments.
            </p>
          </div>
          <div className="lg:col-span-5 group">
            <div className="overflow-hidden rounded-md border-2 border-academy-gold shadow-lg">
              <AcademyImage
                src={IMAGES.regimentalParade}
                alt="Regiment of Midshipmen on parade at Kings Point"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filter */}
      <ScrollReveal>
        <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter regimental areas">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                All Pillars
              </button>
              <button
                type="button"
                onClick={() => setFilter('honor')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'honor'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Honor System
              </button>
              <button
                type="button"
                onClick={() => setFilter('orgs')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'orgs'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Regimental Organizations
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/regimental-life')}
              className="text-light-secondary hover:underline font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Back to Regimental Life
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleCards.map((card) => (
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
        </section>
      </ScrollReveal>
    </div>
  );
}
