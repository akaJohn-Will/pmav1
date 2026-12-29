import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { NAV_ITEMS, RoutePath, SEARCH_INDEX } from '../data/usmmaData';
import { UsMmaSeal } from './UsMmaSeal';

interface HeaderProps {
  currentPath: RoutePath;
  onNavigate: (to: RoutePath) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [dotInfoOpen, setDotInfoOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 6);
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleNav = (to: RoutePath) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onNavigate(to);
  };

  const isActive = (navTo: RoutePath) => {
    if (navTo === '/') return currentPath === '/';
    return currentPath === navTo || currentPath.startsWith(`${navTo}/`);
  };

  return (
    <div className="relative z-40">
      {/* Row 1: Top DOT Identity Strip */}
      <div className="bg-[#0B2D63] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setDotInfoOpen((v) => !v)}
            aria-expanded={dotInfoOpen}
            className="inline-flex items-center gap-2 text-xs text-white/95 hover:text-white cursor-pointer"
          >
            {/* Compact DOT Triskelion Mark */}
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill="#FFFFFF" opacity="0.2" />
              <path
                d="M12 3 C8.5 3 6.5 6 8.5 8.5 C10 10.2 12 10.2 12 12 C12 9 14.5 6 12 3 Z M4 16 C5.8 19 9.5 19.2 10.5 16.2 C11.2 14.2 10.2 12.6 11.8 11.8 C9 12.8 5.5 12.2 4 16 Z M20 16 C18.5 12.2 15 12.8 12.2 11.8 C13.8 12.6 12.8 14.2 13.5 16.2 C14.5 19.2 18.2 19 20 16 Z"
                fill="#FFFFFF"
              />
            </svg>
            <span className="underline underline-offset-2 font-body">
              United States Department of Transportation
            </span>
          </button>
          <span className="hidden sm:inline text-[11px] text-white/75">
            An official website of the United States government
          </span>
        </div>

        <AnimatePresence initial={false}>
          {dotInfoOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="overflow-hidden bg-[#071E44] border-t border-white/10"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-white/90">
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-academy-gold shrink-0" aria-hidden="true">
                    account_balance
                  </span>
                  <p>
                    <strong>Official websites use .gov:</strong> A .gov website belongs to an
                    official government organization in the United States.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-academy-gold shrink-0" aria-hidden="true">
                    lock
                  </span>
                  <p>
                    <strong>Secure .gov websites use HTTPS:</strong> A lock or https:// means
                    you&apos;ve safely connected to the .gov website.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Row 2: Deep Navy Operational Status + Red/Outline Action Buttons */}
      <div className="bg-[#0B2D63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-body">
            <span className="text-white/95 font-medium">Operational Status:</span>
            <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#0A7A0A] text-white text-xs font-bold tracking-wide">
              Open
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => handleNav('/admissions/apply')}
              className="px-4 sm:px-6 py-2.5 bg-[#D11124] hover:bg-[#AE0D1D] text-white text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Request Information
            </button>
            <button
              type="button"
              onClick={() => handleNav('/admissions/steps')}
              className="px-4 sm:px-6 py-2.5 bg-[#D11124] hover:bg-[#AE0D1D] text-white text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Apply Today
            </button>
            <button
              type="button"
              onClick={() => handleNav('/academics/programs')}
              className="px-4 sm:px-6 py-2.5 bg-transparent hover:bg-white/10 text-white border border-white/80 text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Explore Programs
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Crisp White Sticky Primary Navigation Bar with Overlapping Official Seal */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Official Seal + Stacked Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-3 sm:gap-4 shrink-0 group text-left cursor-pointer"
          >
            <div className="relative z-10 mt-0 sm:mt-4 transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-sm">
              <UsMmaSeal className="w-16 h-16 sm:w-[92px] sm:h-[92px]" />
            </div>
            <div className="flex flex-col leading-[1.1] tracking-[0.06em] uppercase">
              <span className="text-[11px] sm:text-[13px] font-bold text-[#4A5568]">
                United States
              </span>
              <span className="text-[13px] sm:text-[16px] font-bold text-[#3B4958]">
                Merchant Marine
              </span>
              <span className="text-[11px] sm:text-[13px] font-bold text-[#4A5568] tracking-[0.14em]">
                Academy
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => handleNav(item.to)}
                    aria-expanded={isOpen}
                    className={`relative px-3 py-2 text-[13px] font-bold uppercase tracking-[0.05em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[#0B2D63]'
                        : 'text-[#5A6572] hover:text-[#0B2D63]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute left-3 right-3 bottom-0.5 h-[2px] bg-[#D11124]" />
                    )}
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
                        className={`absolute ${
                          item.alignRight ? 'right-0' : 'left-0'
                        } top-full pt-2 w-64 z-50`}
                      >
                        <div className="bg-white text-light-on-surface border border-slate-200 border-t-2 border-t-[#0B2D63] rounded-b-md shadow-xl p-2 flex flex-col gap-0.5">
                          {item.children.map((sub, i) => (
                            <button
                              key={`${sub.label}-${i}`}
                              type="button"
                              onClick={() => handleNav(sub.to)}
                              className={`text-left px-3 py-2 rounded-sm hover:bg-[#F0F3FF] hover:text-[#0B2D63] transition-colors cursor-pointer font-body text-body-sm ${
                                i === 0
                                  ? 'text-[#0B2D63] font-bold'
                                  : 'text-slate-700'
                              }`}
                            >
                              {sub.label}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <button
              type="button"
              aria-label="Search USMMA"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((v) => !v)}
              className="ml-2 inline-flex items-center justify-center w-9 h-9 text-[#718096] hover:text-[#0B2D63] transition-colors cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {searchOpen ? 'close' : 'search'}
              </span>
            </button>
          </nav>

          {/* Tablet / Mobile Controls */}
          <div className="flex xl:hidden items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Search USMMA"
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((v) => !v);
                setMobileMenuOpen(false);
              }}
              className="inline-flex items-center justify-center w-10 h-10 text-[#4A5568] hover:text-[#0B2D63] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {searchOpen ? 'close' : 'search'}
              </span>
            </button>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => {
                setMobileMenuOpen((v) => !v);
                setSearchOpen(false);
              }}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-slate-300 text-[#0B2D63] hover:bg-slate-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="overflow-hidden bg-[#F0F3FF] border-t border-slate-200 text-light-on-surface"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-gutter-md flex flex-col gap-gutter-md">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (searchResults.length > 0) handleNav(searchResults[0].to);
                  }}
                  className="flex items-center gap-gutter-md"
                >
                  <input
                    type="search"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search USMMA programs, admissions, Honor Board, Mariners sports, or news..."
                    className="flex-1 px-gutter-md py-2 rounded-sm border border-slate-300 bg-white text-slate-900 font-body text-body-md focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
                  />
                  <button
                    type="submit"
                    className="px-gutter-lg py-2 bg-[#D11124] hover:bg-[#AE0D1D] text-white font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap"
                  >
                    Search
                  </button>
                </form>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {searchResults.length > 0 ? (
                    searchResults.map((res) => (
                      <button
                        key={`${res.to}-${res.title}`}
                        type="button"
                        onClick={() => handleNav(res.to)}
                        className="text-left p-3 rounded-sm bg-white border border-slate-200 hover:border-[#0B2D63] hover:bg-slate-50 transition-all duration-200 cursor-pointer"
                      >
                        <div className="font-label text-label-md text-[#D11124]">
                          {res.section}
                        </div>
                        <div className="font-headline text-title-md text-[#0B2D63]">
                          {res.title}
                        </div>
                        <div className="font-body text-body-sm text-slate-600 line-clamp-1">
                          {res.description}
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="font-body text-body-sm text-slate-600 col-span-full py-2">
                      No matching pages found for &ldquo;{searchQuery}&rdquo;. Try searching for
                      Admissions, Honor Board, Alumni, Mariners, Sea Year, or Waterfront.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile / Tablet Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="xl:hidden overflow-hidden bg-white border-t border-slate-200 text-slate-800 shadow-lg"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col divide-y divide-slate-200 max-h-[70vh] overflow-y-auto">
                {NAV_ITEMS.map((item) => (
                  <div key={item.label} className="py-2">
                    <button
                      type="button"
                      onClick={() => handleNav(item.to)}
                      className={`w-full text-left py-2 text-sm font-bold uppercase tracking-wide cursor-pointer ${
                        isActive(item.to) ? 'text-[#D11124]' : 'text-[#0B2D63]'
                      }`}
                    >
                      {item.label}
                    </button>
                    <div className="pl-3 flex flex-col gap-1 pb-1">
                      {item.children.map((sub, i) => (
                        <button
                          key={`${sub.label}-${i}`}
                          type="button"
                          onClick={() => handleNav(sub.to)}
                          className="text-left py-1 font-body text-body-sm text-slate-600 hover:text-[#0B2D63] cursor-pointer"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
