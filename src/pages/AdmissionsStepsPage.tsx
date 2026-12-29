import { useEffect, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ADMISSION_STEPS, RoutePath } from '../data/usmmaData';

interface AdmissionsStepsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const STORAGE_KEY = 'usmma_admission_steps_v1';

export function AdmissionsStepsPage({ onNavigate }: AdmissionsStepsPageProps) {
  const [completed, setCompleted] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // ignore storage errors
    }
  }, [completed]);

  const toggleStep = (num: number) => {
    setCompleted((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num].sort((a, b) => a - b)
    );
  };

  const progressPct = Math.round((completed.length / ADMISSION_STEPS.length) * 100);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Admissions', to: '/admissions' },
          { label: '8 Steps to Admission & Service Obligation' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <div>
            <h1 className="font-headline text-display-md text-light-primary-container">
              8 Steps to Admission &amp; Service Obligation
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-1">
              Click any step below to mark it complete and track your Class of 2031 application
              readiness.
            </p>
          </div>
          <div className="flex items-center gap-gutter-md shrink-0">
            <span className="font-mono text-mono-md text-light-primary-container tabular-nums bg-light-surface-container px-4 py-2 rounded-sm border border-light-outline-variant">
              {completed.length} / {ADMISSION_STEPS.length} Completed
            </span>
            {completed.length > 0 && (
              <button
                type="button"
                onClick={() => setCompleted([])}
                className="font-label text-label-md text-light-secondary hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-light-surface-container rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-academy-gold h-full transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {ADMISSION_STEPS.map((step) => {
            const done = completed.includes(step.number);
            return (
              <button
                key={step.number}
                type="button"
                aria-pressed={done}
                onClick={() => toggleStep(step.number)}
                className={`text-left h-full rounded-md p-gutter-lg border transition-colors flex flex-col justify-between gap-gutter-md cursor-pointer ${
                  done
                    ? 'bg-light-secondary-container border-light-secondary text-light-on-secondary-container'
                    : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-secondary'
                }`}
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-label-md text-light-secondary tabular-nums">
                      Step {step.number}
                    </span>
                    <span
                      className={`material-symbols-outlined text-title-lg ${
                        done ? 'text-light-secondary' : 'text-light-outline-variant'
                      }`}
                      aria-hidden="true"
                    >
                      {done ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </div>
                  <h2 className="font-headline text-title-lg text-light-primary-container">
                    {step.title}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {step.checklistDesc}
                  </p>
                </div>
                <span className="font-label text-label-sm text-light-primary-container">
                  {done ? 'Completed' : 'Mark complete'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Service Obligation Table */}
        <div className="flex flex-col gap-gutter-md pt-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              Post-Graduation Service Obligation Options
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/admissions/apply')}
              className="px-gutter-lg py-2.5 rounded-sm bg-academy-gold text-light-primary hover:bg-academy-gold-soft font-label text-label-lg transition-colors cursor-pointer"
            >
              Request Information Packet
            </button>
          </div>
          <div className="overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-primary-container text-light-on-primary">
                  <th className="px-gutter-lg py-3 font-label text-label-lg">Career Option</th>
                  <th className="px-gutter-lg py-3 font-label text-label-lg">
                    Maritime / Active Duty Commitment
                  </th>
                  <th className="px-gutter-lg py-3 font-label text-label-lg">
                    Reserve Commitment
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                <tr className="hover:bg-light-surface-container-low">
                  <td className="px-gutter-lg py-4 font-headline text-title-md text-light-primary-container">
                    U.S. Maritime Industry + Reserve
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface">
                    5 years sailing on U.S.-flag vessels or maritime ashore
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface">
                    8 years in Armed Forces Reserve
                  </td>
                </tr>
                <tr className="hover:bg-light-surface-container-low">
                  <td className="px-gutter-lg py-4 font-headline text-title-md text-light-primary-container">
                    Active Duty Military Officer
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface">
                    5 years active duty in Navy, Coast Guard, Marine Corps, Army, Air Force, or
                    Space Force
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface">
                    Remaining 3 years Ready Reserve
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
