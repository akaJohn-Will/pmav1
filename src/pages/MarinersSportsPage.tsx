import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface MarinersSportsPageProps {
  onNavigate: (to: RoutePath) => void;
}

type SportFilter = 'all' | 'varsity' | 'club';

const SPORTS_CARDS = [
  {
    id: 'football',
    category: 'varsity' as const,
    kicker: 'TOMB FIELD · NEWMAC',
    kickerClass: 'text-light-tertiary',
    title: "Football & Secretaries' Cup",
    desc: 'Annual federal service academy rivalry against the U.S. Coast Guard Academy Bears, alternating between Kings Point and New London.',
  },
  {
    id: 'varsity',
    category: 'varsity' as const,
    kicker: "O'HARA HALL · SKYLINE",
    kickerClass: 'text-light-secondary',
    title: "Men's & Women's Varsity",
    desc: 'Basketball, Soccer, Lacrosse, Swimming & Diving, Wrestling, Volleyball, Baseball, Track & Field, and Cross Country.',
  },
  {
    id: 'club',
    category: 'club' as const,
    kicker: 'ICSA & COLLEGIATE CLUBS',
    kickerClass: 'text-light-secondary',
    title: 'Sailing, Crew, Rugby & Pistol',
    desc: "Dinghy & Offshore Sailing out of Yocum Sailing Center, plus Men's & Women's Crew, Rugby, Ice Hockey, and Rifle/Pistol teams.",
  },
];

export function MarinersSportsPage({ onNavigate }: MarinersSportsPageProps) {
  const [filter, setFilter] = useState<SportFilter>('all');

  const visibleCards =
    filter === 'all' ? SPORTS_CARDS : SPORTS_CARDS.filter((card) => card.category === filter);

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Athletics', to: '/athletics' },
          { label: 'Mariners Varsity & Club Sports' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero */}
      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              NCAA Division III · Skyline &amp; NEWMAC
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary text-balance">
              Mariners Varsity &amp; Club Sports
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Competing as the Mariners in NCAA Division III, USMMA fields varsity teams across
              Tomb Field, O&apos;Hara Hall, and the Yocum Sailing Center, highlighted by the annual
              Secretaries&apos; Cup Football rivalry against the U.S. Coast Guard Academy.
            </p>
          </div>
          <div className="lg:col-span-5 group">
            <div className="overflow-hidden rounded-md border-2 border-academy-gold shadow-lg">
              <AcademyImage
                src={IMAGES.marinersSailing}
                alt="USMMA Mariners intercollegiate sailing on Long Island Sound"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Sports Filter */}
      <ScrollReveal>
        <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter Mariners sports">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                All Programs
              </button>
              <button
                type="button"
                onClick={() => setFilter('varsity')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'varsity'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                NCAA Division III
              </button>
              <button
                type="button"
                onClick={() => setFilter('club')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'club'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Competitive Club Sports
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/athletics')}
              className="text-light-secondary hover:underline font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Back to Athletics Overview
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
