import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ADMISSION_STEPS, IMAGES, RoutePath } from '../data/usmmaData';

interface AdmissionsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const ADMISSIONS_STATS = [
  { value: '50 Years', label: 'Celebrating Accepting Female Applicants' },
  { value: '27–32%', label: 'Acceptance Rate' },
  { value: '13:1', label: 'Student-to-Faculty Ratio' },
  { value: '285', label: 'Class of 2030 Reporting for INDOC' },
];

export function AdmissionsPage({ onNavigate }: AdmissionsPageProps) {
  return (
    <div className="page-enter">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Admissions' }]} onNavigate={onNavigate} />

      {/* Hero */}
      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container">
              Admissions
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Your journey to becoming a future maritime officer or military leader starts here.
              Upon graduation, you can work as a U.S. Merchant Marine Officer while serving as a
              reserve officer, or apply to serve as an active-duty officer in any branch of the
              nation&apos;s Armed Forces.
            </p>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <p className="font-label text-label-lg text-light-primary-container">
                Important Application Updates — Class of 2031
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                <strong className="text-light-on-surface">February 1:</strong> Deadline to submit a
                completed application.
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                <strong className="text-light-on-surface">May 1:</strong> Deadline for appointed
                candidates to accept or decline their status.
              </p>
            </div>
            <div className="flex flex-wrap gap-gutter-md pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="px-gutter-lg py-3 rounded-sm bg-academy-gold text-light-primary hover:bg-academy-gold-soft font-label text-label-lg transition-colors cursor-pointer"
              >
                Open 8-Step Checklist
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/apply')}
                className="px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                Request Information
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <AcademyImage
              src={IMAGES.commencement}
              alt="USMMA Midshipmen at Commencement"
              className="w-full h-80 object-cover rounded-md border border-light-outline-variant shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Content + Sidebar */}
      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-primary-container border-b border-light-outline-variant pb-2">
            In This Section
          </h2>
          <nav className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => onNavigate('/admissions/steps')}
              className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-primary-container font-label text-label-md cursor-pointer"
            >
              The 8 Steps to Admission
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/admissions/steps')}
              className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
            >
              Academic Requirements
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/admissions/steps')}
              className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
            >
              Selection Process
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
              Financial Aid &amp; Request Info
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/admissions/apply')}
              className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
            >
              Admissions Visits
            </button>
          </nav>
        </aside>

        <div className="lg:col-span-9 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              The 8 Steps To Admission
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/admissions/steps')}
              className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer"
            >
              Track Your Progress →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
            {ADMISSION_STEPS.map((step) => (
              <button
                key={step.number}
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="text-left h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded-md p-gutter-lg flex items-start gap-gutter-md transition-colors cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-light-primary-container text-academy-gold font-headline text-title-md flex items-center justify-center shrink-0 tabular-nums">
                  {step.number}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-title-lg text-light-primary-container">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {step.overviewDesc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-section-lg bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-2 md:grid-cols-4 gap-gutter-lg text-center">
          {ADMISSIONS_STATS.map((stat) => (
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
