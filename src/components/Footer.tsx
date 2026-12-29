import { RoutePath } from '../data/usmmaData';

interface FooterProps {
  onNavigate: (to: RoutePath) => void;
}

const FOOTER_LINKS: { label: string; to: RoutePath }[] = [
  { label: 'About', to: '/about' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Academics', to: '/academics' },
  { label: 'Regimental Life', to: '/regimental-life' },
  { label: 'Honor Board', to: '/regimental-life/honor-board' },
  { label: 'Athletics', to: '/athletics' },
  { label: 'Mariners Sports', to: '/athletics/mariners-sports' },
  { label: 'Sea Year', to: '/sea-year' },
  { label: 'Waterfront', to: '/waterfront' },
  { label: 'Alumni & Visitors', to: '/about/alumni-visitors' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-primary text-light-on-primary pt-section pb-gutter-xl border-t-4 border-academy-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-primary-container">
        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <p className="font-headline text-title-lg text-light-on-primary">
            U.S. MERCHANT MARINE ACADEMY
          </p>
          <p className="font-body text-body-md text-light-on-primary-container">
            300 Steamboat Road
            <br />
            Kings Point, NY 11024
          </p>
          <p className="font-body text-body-sm text-light-on-primary-container pt-gutter-sm">
            Phone: <span className="font-mono tabular-nums">516-726-5800</span>
            <br />
            Business Hours: 8:00am–4:00pm ET, M–F
          </p>
        </div>
        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <p className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
            Main Navigation
          </p>
          <div className="grid grid-cols-2 gap-gutter-sm">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.to}
                type="button"
                onClick={() => onNavigate(link.to)}
                className="text-left text-light-on-primary-container hover:text-academy-gold font-body text-body-sm transition-colors duration-300 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col items-start md:items-end justify-between gap-gutter-md">
          <div className="text-left md:text-right">
            <p className="font-headline text-headline-md text-academy-gold italic">
              &ldquo;Acta Non Verba&rdquo;
            </p>
            <p className="font-body text-body-sm text-light-on-primary-container">
              — Deeds Not Words
            </p>
          </div>
          <p className="font-body text-body-sm text-light-on-primary-container">
            Maritime Administration · U.S. Department of Transportation
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <span className="font-body text-body-sm text-light-on-primary-container">
          United States Merchant Marine Academy · Official Federal Service Academy
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/about/newsroom')}
            className="font-body text-body-sm text-light-on-primary-container hover:text-academy-gold transition-colors cursor-pointer"
          >
            Newsroom
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/about/alumni-visitors')}
            className="font-body text-body-sm text-light-on-primary-container hover:text-academy-gold transition-colors cursor-pointer"
          >
            Visitor &amp; Alumni Info
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/admissions/apply')}
            className="font-body text-body-sm text-light-on-primary-container hover:text-academy-gold transition-colors cursor-pointer"
          >
            Contact Admissions
          </button>
        </div>
      </div>
    </footer>
  );
}
