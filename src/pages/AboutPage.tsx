import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { PreFooterCta } from '../components/PreFooterCta';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface AboutPageProps {
  onNavigate: (to: RoutePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-enter">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About USMMA' }]} onNavigate={onNavigate} />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Sidebar */}
        <aside className="lg:col-span-3 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary-container border-b border-light-outline-variant pb-2">
              In This Section
            </h2>
            <nav className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="text-left px-2.5 py-2 rounded-sm bg-light-surface-container text-light-primary-container font-label text-label-md cursor-pointer"
              >
                About USMMA
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about/leadership')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Leadership, History &amp; Accreditation
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about/newsroom')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Newsroom &amp; Academy Calendar
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about/alumni-visitors')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Alumni, Parents &amp; Visitor Guide
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Service Obligation
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/apply')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Visiting &amp; Contact Us
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Admissions Overview
              </button>
            </nav>
          </div>

          <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-academy-gold">General Information</h3>
            <p className="font-body text-body-sm text-light-on-primary-container">
              300 Steamboat Road
              <br />
              Kings Point, NY 11024
            </p>
            <p className="font-mono text-mono-md text-light-on-primary tabular-nums">
              516-726-5800
            </p>
            <p className="font-body text-body-sm text-light-on-primary-container">
              8:00am–4:30pm ET, M–F
            </p>
          </div>
        </aside>

        {/* Main Body */}
        <div className="lg:col-span-9 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container text-balance">
              About the United States Merchant Marine Academy
            </h1>
            <AcademyImage
              src={IMAGES.wileyHall}
              alt="Wiley Hall at USMMA is a grand, classical-style white building"
              className="w-full h-80 object-cover rounded-md border border-light-outline-variant shadow-sm"
            />
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              The United States Merchant Marine Academy is a federal service academy that educates
              and graduates leaders of exemplary character who are committed to serve the national
              security, marine transportation, and economic needs of the United States as licensed
              Merchant Marine Officers and commissioned officers in the Armed Forces.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              With 95 percent of the world&apos;s products transported over water, these leaders are
              vital to the effective operation of our merchant fleet for both commercial and
              military transport in peace and war. Academy graduates abide by the motto:
              &ldquo;Acta Non Verba,&rdquo; or &ldquo;Deeds Not Words,&rdquo; and are leaders that
              exemplify the concept of service-above-self.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-xl">
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              A Unique Combination of Credentials
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Known for its rigorous academic program, USMMA requires more credit hours for a
              baccalaureate degree than any other federal service academy. Midshipmen who master
              this demanding curriculum earn:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-3xl text-light-secondary" aria-hidden="true">
                  school
                </span>
                <h3 className="font-headline text-title-lg text-light-primary-container">
                  Bachelor of Science
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Middle States accredited engineering &amp; nautical science degree.
                </p>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-3xl text-light-secondary" aria-hidden="true">
                  verified_user
                </span>
                <h3 className="font-headline text-title-lg text-light-primary-container">
                  U.S. Coast Guard License
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Third Mate or Third Assistant Engineer unlimited license.
                </p>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-3xl text-light-secondary" aria-hidden="true">
                  military_tech
                </span>
                <h3 className="font-headline text-title-lg text-light-primary-container">
                  Officer&apos;s Commission
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Commission in the U.S. Armed Forces reserve or active duty.
                </p>
              </article>
            </div>
          </div>

          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              The Fourth Arm of Defense
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              All graduates have a service obligation upon graduation that provides the most career
              options offered by any of the federal academies. Graduates can choose to work five
              years in the United States maritime industry with eight years of service as an officer
              in any reserve unit of the Armed Forces, or five years on active duty in any of the
              nation&apos;s Armed Forces.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              In time of war or national emergency, the U.S. Merchant Marine becomes vital to
              national security as the &ldquo;fourth arm of defense.&rdquo; Today, the United States
              imports approximately 85 percent of some 77 strategic commodities critical to
              America&apos;s industry and defense—99 percent of which are transported by merchant
              vessels.
            </p>
          </div>
        </div>
      </section>

      <PreFooterCta onNavigate={onNavigate} />
    </div>
  );
}
