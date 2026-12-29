import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { PreFooterCta } from '../components/PreFooterCta';
import { ScrollReveal } from '../components/ScrollReveal';
import { ACADEMIC_PROGRAMS, IMAGES, NEWS_ITEMS, RoutePath } from '../data/usmmaData';

interface HomePageProps {
  onNavigate: (to: RoutePath) => void;
}

const PROMO_VIDEO_URL =
  'https://www.usmma.edu/sites/usmma.dot.gov/files/2026-04/USMMA-video-promo-cut5.mp4';

const ATHLETICS_SLIDES = [
  {
    src: IMAGES.marinersSailing,
    alt: 'USMMA Mariners Intercollegiate Sailing racing on Long Island Sound',
  },
  {
    src: IMAGES.athleticsSailing,
    alt: 'USMMA Mariners Sailing Team underway during regatta',
  },
  {
    src: IMAGES.regimentalParade,
    alt: 'Midshipmen athletics and regimental spirit on Tomb Field',
  },
  {
    src: IMAGES.malloryPier,
    alt: 'Waterfront athletics and training vessels at Mallory Pier',
  },
  {
    src: IMAGES.heroKingsPoint,
    alt: 'Kings Point campus waterfront overlooking Long Island Sound',
  },
  {
    src: IMAGES.commencement,
    alt: 'Midshipmen celebrating at Kings Point Commencement',
  },
  {
    src: IMAGES.seaYearVessel,
    alt: 'Global maritime training underway during Sea Year',
  },
  {
    src: IMAGES.wileyHall,
    alt: 'Historic Wiley Hall at the United States Merchant Marine Academy',
  },
];

const HOME_STATS = [
  { value: '975', label: 'Student Population' },
  { value: '13:1', label: 'Student-to-Faculty Ratio' },
  { value: '40+', label: 'Registered Student Organizations' },
  { value: '1,866', label: 'Class Applications' },
  { value: '27', label: 'Varsity Teams & Intramural Sports' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const [slideIndex, setSlideIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);

  const featuredNews = [NEWS_ITEMS[0], NEWS_ITEMS[1], NEWS_ITEMS[3]];

  // Auto-advance Athletics slider every 5 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideDir(1);
      setSlideIndex((prev) => (prev + 1) % ATHLETICS_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (nextIdx: number) => {
    setSlideDir(nextIdx > slideIndex ? 1 : -1);
    setSlideIndex(nextIdx);
  };

  const prevSlide = () => {
    setSlideDir(-1);
    setSlideIndex((prev) => (prev - 1 + ATHLETICS_SLIDES.length) % ATHLETICS_SLIDES.length);
  };

  const nextSlide = () => {
    setSlideDir(1);
    setSlideIndex((prev) => (prev + 1) % ATHLETICS_SLIDES.length);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <div>
      {/* Hero Banner with Full-Bleed USMMA Promo Video */}
      <section className="relative bg-[#0B2D63] text-white overflow-hidden">
        <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
          {!videoFailed ? (
            <video
              ref={videoRef}
              src={PROMO_VIDEO_URL}
              poster={IMAGES.heroKingsPoint}
              autoPlay
              loop
              muted
              playsInline
              onError={() => setVideoFailed(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <AcademyImage
              src={IMAGES.heroKingsPoint}
              alt="United States Merchant Marine Academy campus at Kings Point overlooking Long Island Sound"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Measured Dark Navy Scrim for crisp legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071E44]/85 via-[#0B2D63]/55 to-[#071E44]/20" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-section-lg w-full">
            <div className="max-w-2xl flex flex-col gap-gutter-lg">
              <h1 className="font-headline text-3xl sm:text-4xl lg:text-display-lg text-white text-balance drop-shadow-sm">
                The Experience of a Lifetime; A Lifetime of Experience
              </h1>
              <p className="font-body text-body-lg text-white/90 text-pretty">
                With 95 percent of the world&apos;s products transported over water, our graduates
                are vital to the effective operation of our merchant fleet for both commercial and
                military transport during war and peace.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('/admissions/steps')}
                  className="inline-flex items-center justify-center px-gutter-lg py-3 bg-[#D11124] hover:bg-[#AE0D1D] text-white font-label text-label-lg uppercase tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Apply Today
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/academics/programs')}
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 border border-white text-white hover:bg-white/15 font-label text-label-lg uppercase tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Explore Programs
                </button>
              </div>
            </div>
          </div>

          {/* Video Playback Controls (bottom-right) */}
          {!videoFailed && (
            <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
                className="w-10 h-10 bg-[#0B2D63]/80 hover:bg-[#0B2D63] border border-white/40 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
                className="w-10 h-10 bg-[#0B2D63]/80 hover:bg-[#0B2D63] border border-white/40 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {isMuted ? 'volume_off' : 'volume_up'}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* About the Academy */}
      <ScrollReveal>
        <section className="py-section-lg bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="w-10 h-1 bg-[#D11124]" />
              <h2 className="font-headline text-headline-lg text-[#3B4958]">
                About the Academy
              </h2>
              <p className="font-body text-body-lg text-slate-600 text-pretty">
                We are a federal service academy that educates leaders of exemplary character who
                are inspired to serve the national security, marine transportation, and economic
                needs of the United States as licensed Merchant Marine Officers and commissioned
                officers in the Armed Forces.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 px-gutter-lg py-3 bg-[#D11124] hover:bg-[#AE0D1D] text-white font-label text-label-lg uppercase tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Learn More
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about/leadership')}
                  className="inline-flex items-center gap-2 px-gutter-lg py-3 border border-[#0B2D63] text-[#0B2D63] hover:bg-[#F0F3FF] font-label text-label-lg uppercase tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Accreditation
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about/alumni-visitors')}
                  className="inline-flex items-center gap-2 px-gutter-lg py-3 border border-slate-300 text-slate-700 hover:bg-slate-50 font-label text-label-lg uppercase tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Alumni &amp; Visitors
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 group">
              <div className="overflow-hidden border border-slate-200 shadow-sm">
                <AcademyImage
                  src={IMAGES.wileyHall}
                  alt="Wiley Hall at the U.S. Merchant Marine Academy"
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Split Layout: Academics (5 Programs List) & Regimental Life (Matching Screenshot 3) */}
      <ScrollReveal>
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {/* Left Column: Academics */}
            <div className="py-section-lg lg:pr-12 flex flex-col gap-6">
              <div>
                <div className="w-10 h-1 bg-[#D11124] mb-3" />
                <h2 className="font-headline text-headline-lg text-[#3B4958]">Academics</h2>
                <p className="font-body text-body-md text-slate-600 mt-2">
                  Midshipmen select their major course of study from among five programs:
                </p>
              </div>

              <ul className="flex flex-col gap-5">
                {ACADEMIC_PROGRAMS.map((prog) => (
                  <li key={prog.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate('/academics/programs')}
                      className="text-left group flex items-start gap-3 cursor-pointer w-full"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[#D11124] text-sm mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        ▸
                      </span>
                      <div className="flex flex-col">
                        <span className="font-title text-[17px] font-bold text-[#005A9C] group-hover:text-[#0B2D63] group-hover:underline leading-snug">
                          {prog.title}
                        </span>
                        <span className="font-body text-body-sm text-slate-600 mt-0.5">
                          {prog.shortDesc}
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/academics/programs')}
                  className="inline-flex items-center justify-center px-8 py-3 bg-[#D11124] hover:bg-[#AE0D1D] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                >
                  Explore Programs
                </button>
              </div>
            </div>

            {/* Right Column: Regimental Life */}
            <div className="py-section-lg lg:pl-12 flex flex-col gap-6">
              <div>
                <div className="w-10 h-1 bg-[#D11124] mb-3" />
                <h2 className="font-headline text-headline-lg text-[#3B4958]">
                  Regimental Life
                </h2>
              </div>

              {/* Dotted pattern framing matching screenshot */}
              <div
                className="p-4 sm:p-5 group cursor-pointer"
                style={{
                  backgroundImage: 'radial-gradient(#CBD5E1 1.25px, transparent 1.25px)',
                  backgroundSize: '12px 12px',
                }}
                onClick={() => onNavigate('/regimental-life')}
              >
                <div className="overflow-hidden shadow-sm bg-white">
                  <AcademyImage
                    src={IMAGES.regimentalParade}
                    alt="Regiment of Midshipmen in formation at Kings Point"
                    className="w-full h-72 sm:h-80 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/regimental-life')}
                  className="text-left font-title text-[19px] font-bold text-[#005A9C] hover:underline cursor-pointer"
                >
                  What is it like to be a Midshipman?
                </button>
                <p className="font-body text-body-md text-slate-600 text-pretty">
                  Learn more from people involved in various activities, spanning Sunday to
                  Saturday, athletics to welding, Plebe to Firstclassman.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/regimental-life')}
                    className="text-[#0B2D63] hover:text-[#D11124] font-label text-label-md uppercase tracking-wide transition-colors cursor-pointer"
                  >
                    Explore Regimental Life →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/regimental-life/honor-board')}
                    className="text-[#005A9C] hover:underline font-label text-label-md cursor-pointer"
                  >
                    Honor Board &amp; Organizations
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Full-Width Blue Athletics Section with Interactive Image Carousel Slider (Matching Screenshot 4) */}
      <ScrollReveal>
        <section className="relative bg-gradient-to-br from-[#0069C7] via-[#005EB4] to-[#004E9A] text-white py-section-lg overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div>
              <div className="w-10 h-1 bg-[#D11124] mb-3" />
              <h2 className="font-headline text-headline-lg text-white">Athletics</h2>
            </div>

            {/* Split Image Carousel + Striped Dark Navy Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-2 shadow-xl overflow-hidden">
              {/* Left: Sliding Image Carousel */}
              <div className="relative h-72 sm:h-96 bg-[#0B2D63] overflow-hidden">
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={slideIndex}
                    initial={{ opacity: 0, x: slideDir * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -slideDir * 40 }}
                    transition={{ duration: 0.32, ease: [0.2, 0, 0, 1] }}
                    className="absolute inset-0"
                  >
                    <AcademyImage
                      src={ATHLETICS_SLIDES[slideIndex].src}
                      alt={ATHLETICS_SLIDES[slideIndex].alt}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Crisp Red Prev/Next Controls on Bottom-Right Corner */}
                <div className="absolute bottom-4 right-0 z-10 flex items-center">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous athletics photo"
                    className="w-10 h-10 bg-[#D11124] hover:bg-[#AE0D1D] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next athletics photo"
                    className="w-10 h-10 bg-[#D11124] hover:bg-[#AE0D1D] text-white border-l border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>

              {/* Right: Diagonal-Striped Dark Navy Panel */}
              <div
                className="p-8 sm:p-12 flex flex-col justify-center gap-5"
                style={{
                  backgroundColor: '#0D2B57',
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 2px, transparent 2px, transparent 10px)',
                }}
              >
                <div className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#D11124] text-sm mt-1 shrink-0">
                    ▸
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-title text-xl font-bold text-white">
                      About The USMMA Athletics Program
                    </h3>
                    <p className="font-body text-body-md text-white/90 leading-relaxed max-w-md">
                      The athletic program offers 27 varsity team and intramural sports. These teams
                      have been successful at levels ranging from NCAA Division III National
                      Champions to Conference Champions.
                    </p>
                  </div>
                </div>
                <div className="pl-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/athletics')}
                    className="px-7 py-3 bg-[#D11124] hover:bg-[#AE0D1D] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                  >
                    Explore All Sports
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/athletics/mariners-sports')}
                    className="px-6 py-3 border border-white/60 hover:bg-white/10 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                  >
                    Mariners Sports
                  </button>
                </div>
              </div>
            </div>

            {/* Carousel Pagination Dots */}
            <div
              className="flex items-center justify-center gap-3 pt-1"
              role="tablist"
              aria-label="Athletics photo slides"
            >
              {ATHLETICS_SLIDES.map((slide, idx) => (
                <button
                  key={`${slide.alt}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIndex}
                  aria-label={`View slide ${idx + 1}`}
                  onClick={() => goToSlide(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === slideIndex
                      ? 'bg-[#D11124] scale-110'
                      : 'bg-white/90 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Split Layout: Sea Year Training & News & Events */}
      <ScrollReveal>
        <section className="py-section-lg bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Sea Year Training */}
            <div className="flex flex-col gap-5">
              <div>
                <div className="w-10 h-1 bg-[#D11124] mb-3" />
                <h2 className="font-headline text-headline-lg text-[#3B4958]">
                  Sea Year Training
                </h2>
              </div>
              <article className="group border border-slate-200 overflow-hidden bg-slate-50 flex flex-col flex-1 transition-all duration-300 hover:shadow-md hover:border-[#0B2D63]">
                <div className="overflow-hidden">
                  <AcademyImage
                    src={IMAGES.seaYearVessel}
                    alt="Commercial vessel underway during Sea Year"
                    className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-title text-lg font-bold text-[#005A9C]">
                      The World is Our Campus
                    </h3>
                    <p className="font-body text-body-md text-slate-600">
                      Every USMMA graduate completes over 300 days at sea, working aboard
                      Commercial, Passenger, or Military vessels actively engaged in global
                      operations.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('/sea-year')}
                      className="text-[#0B2D63] hover:text-[#D11124] font-label text-label-md uppercase tracking-wide transition-colors cursor-pointer"
                    >
                      Discover Sea Year →
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/sea-year/vessels')}
                      className="text-[#005A9C] hover:underline font-label text-label-md cursor-pointer"
                    >
                      Vessels &amp; Schedule
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* News & Events */}
            <div className="flex flex-col gap-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="w-10 h-1 bg-[#D11124] mb-3" />
                  <h2 className="font-headline text-headline-lg text-[#3B4958]">
                    News &amp; Events
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/about/newsroom')}
                  className="text-[#005A9C] hover:underline font-label text-label-md cursor-pointer pb-1 whitespace-nowrap"
                >
                  View Newsroom →
                </button>
              </div>
              <div className="flex flex-col divide-y divide-slate-200 border border-slate-200 bg-white flex-1">
                {featuredNews.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate('/about/newsroom')}
                    className="text-left p-5 hover:bg-[#F0F3FF] transition-colors flex flex-col gap-1.5 cursor-pointer flex-1 justify-center"
                  >
                    <span className="font-mono text-label-md text-[#D11124] tabular-nums">
                      {item.date}
                    </span>
                    <h3 className="font-headline text-title-lg text-[#0B2D63] leading-snug">
                      {item.title}
                    </h3>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* By The Numbers */}
      <ScrollReveal>
        <section className="py-section-lg bg-[#0B2D63] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-gutter-xl">
            <h2 className="font-headline text-headline-lg text-white text-center">
              By The Numbers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-gutter-lg text-center">
              {HOME_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1 p-gutter-md bg-[#071E44] border border-white/15 transition-all duration-300 hover:border-academy-gold"
                >
                  <span className="font-headline text-display-md text-academy-gold tabular-nums">
                    {stat.value}
                  </span>
                  <span className="font-body text-body-sm text-white/85">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <PreFooterCta onNavigate={onNavigate} />
    </div>
  );
}
