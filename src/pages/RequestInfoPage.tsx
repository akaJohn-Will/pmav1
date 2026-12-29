import { FormEvent, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ACADEMIC_PROGRAMS, RoutePath } from '../data/usmmaData';

interface RequestInfoPageProps {
  onNavigate: (to: RoutePath) => void;
}

type PersonaKey = 'student' | 'parent' | 'enlisted' | 'counselor';

const PERSONAS: Record<PersonaKey, { label: string; title: string; desc: string }> = {
  student: {
    label: 'High School Student',
    title: 'Pathway: High School Applicant',
    desc: 'Begin your congressional nomination requests in spring of junior year. Complete your SAT/ACT, Candidate Fitness Assessment, and DoDMERB medical exam before the February 1 deadline.',
  },
  parent: {
    label: 'Parent / Family',
    title: 'Pathway: Parents & Families',
    desc: 'Learn about tuition-free federal service academy education, Indoctrination (INDOC), Parents Weekend, and post-graduation career security.',
  },
  enlisted: {
    label: 'Prior Enlisted',
    title: 'Pathway: Prior Enlisted & Transfers',
    desc: 'Active-duty, Reserve, and National Guard service members under age 25 can apply through Special Applicant Pathways with service-connected nominations.',
  },
  counselor: {
    label: 'Counselor / Coach',
    title: 'Pathway: Counselors & Coaches',
    desc: 'Access academic profile benchmarks, Congressional Academy Days schedules, and athletic recruiting contacts for prospective midshipmen.',
  },
};

interface SavedInquiry {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  entryYear: string;
  major: string;
  persona: string;
  submittedAt: string;
}

const STORAGE_KEY = 'usmma_inquiries_v1';

export function RequestInfoPage({ onNavigate }: RequestInfoPageProps) {
  const [persona, setPersona] = useState<PersonaKey>('student');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [entryYear, setEntryYear] = useState('Class of 2031 (Fall 2027)');
  const [major, setMajor] = useState(ACADEMIC_PROGRAMS[0].title);
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);

  const [history, setHistory] = useState<SavedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const record: SavedInquiry = {
      id: `${Date.now()}`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      entryYear,
      major,
      persona: PERSONAS[persona].label,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    const next = [record, ...history].slice(0, 5);
    setHistory(next);
    setSubmitted(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setFirstName('');
    setLastName('');
    setEmail('');
  };

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Admissions', to: '/admissions' },
          { label: 'Request Information & Apply' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Persona Switcher & Summary */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-display-md text-light-primary-container">
              Request Information &amp; Apply
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Select your applicant profile to view tailored guidance for joining the Regiment of
              Midshipmen.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            {(Object.keys(PERSONAS) as PersonaKey[]).map((key) => {
              const active = persona === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPersona(key)}
                  className={`px-gutter-md py-3 rounded-sm border text-left transition-colors duration-state-change font-label text-label-lg cursor-pointer ${
                    active
                      ? 'bg-light-primary-container text-light-on-primary border-light-primary-container'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                  }`}
                >
                  {PERSONAS[key].label}
                </button>
              );
            })}
          </div>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary-container">
              {PERSONAS[persona].title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {PERSONAS[persona].desc}
            </p>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-2">
              <span className="font-mono text-label-md text-light-secondary">
                Application Portal: Login.gov
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer whitespace-nowrap"
              >
                View 8 Steps
              </button>
            </div>
          </article>
        </div>

        {/* Right: Inquiry Form */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl shadow-sm">
            <h2 className="font-headline text-headline-md text-light-primary-container mb-gutter-md">
              Admissions Inquiry Form
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="first-name"
                  className="font-label text-label-md text-light-on-surface"
                >
                  First Name
                </label>
                <input
                  id="first-name"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Alex"
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="last-name"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Last Name
                </label>
                <input
                  id="last-name"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Mercer"
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                />
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label htmlFor="email" className="font-label text-label-md text-light-on-surface">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.mercer@example.edu"
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="entry-year"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Intended Entry Class
                </label>
                <select
                  id="entry-year"
                  value={entryYear}
                  onChange={(e) => setEntryYear(e.target.value)}
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                >
                  <option>Class of 2031 (Fall 2027)</option>
                  <option>Class of 2032 (Fall 2028)</option>
                  <option>Class of 2033 (Fall 2029)</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="major" className="font-label text-label-md text-light-on-surface">
                  Academic Interest
                </label>
                <select
                  id="major"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                >
                  {ACADEMIC_PROGRAMS.map((p) => (
                    <option key={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                <button
                  type="submit"
                  className="px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary transition-colors duration-state-change font-label text-label-lg cursor-pointer"
                >
                  Request Information Packet
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/admissions/steps')}
                  className="px-gutter-lg py-3 rounded-sm bg-academy-gold text-light-primary hover:bg-academy-gold-soft transition-colors duration-state-change font-label text-label-lg cursor-pointer"
                >
                  Start Online Application
                </button>
              </div>
            </form>

            {submitted && (
              <div
                role="status"
                className="mt-gutter-lg p-gutter-md rounded-sm bg-light-secondary-container text-light-on-secondary-container border border-light-secondary"
              >
                <p className="font-body text-body-md">
                  Thank you, <strong>{submitted.firstName}</strong>. Your USMMA Admissions
                  Information Packet ({submitted.entryYear} · {submitted.major}) and regional
                  Admissions Officer contact details have been queued.
                </p>
              </div>
            )}
          </div>

          {history.length > 0 && (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-md text-light-primary-container">
                Saved Requests
              </h3>
              <ul className="divide-y divide-light-outline-variant">
                {history.map((item) => (
                  <li key={item.id} className="py-2 flex flex-wrap justify-between gap-2 text-body-sm">
                    <span className="font-body text-light-on-surface">
                      <strong>
                        {item.firstName} {item.lastName}
                      </strong>{' '}
                      · {item.major} · {item.persona}
                    </span>
                    <span className="font-mono text-label-md text-light-secondary tabular-nums">
                      {item.submittedAt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
