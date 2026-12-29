export type RoutePath =
  | '/'
  | '/about'
  | '/about/leadership'
  | '/about/newsroom'
  | '/about/alumni-visitors'
  | '/admissions'
  | '/admissions/steps'
  | '/admissions/apply'
  | '/academics'
  | '/academics/programs'
  | '/regimental-life'
  | '/regimental-life/honor-board'
  | '/athletics'
  | '/athletics/mariners-sports'
  | '/sea-year'
  | '/sea-year/vessels'
  | '/waterfront'
  | '/waterfront/fleet';

export const IMAGES = {
  heroKingsPoint:
    'https://lh3.googleusercontent.com/aida/ALJJyrDOgQD48p6JuLIIO-mK6Nm_yOwXd2mSnR7qVl9TpEBm3RnVNtMfLaxxPgS6jDPswBMLn2_mRjnPwFaRGl2V3Rp4Uik9rgBe6r4Zy0R93kgEyJfQdPFuuwpGXZF11Bo5YoDY0LCTBnMcqEOzC5cay3DWcvlJv-g23Hu2wQDKcCbknpJUOHZd6TI4_a7cn3lPNGqjj7LpRHQKPFIEy3C-GROqifvmK8WB6Lrs-glCDMXz9of5bAvZrE9jHgg',
  wileyHall:
    'https://lh3.googleusercontent.com/aida/ALJJyrCcqhAfU1rTLe4zYeIhDp-S_SBYDikjAROTc5HeIwFQmLyO9j0wfbLa72YRoFfzOuhCcaEeACf2Q4bUBVVxzuxSdaaN3yGuDIWM_DJo8XVm3tDhu9L46nKS7USNVEzTxslfCmxiyP9vgSv6tYq1xaXQrIi55xabolaOnoW0yepWELDr33yQq7Vs8wsyZ_1iD1g8EPOlCn5dbccvY6Kc38Tx8V5wKFOgVw8EqTPresvA3a8lljVL7FZroQ',
  bridgeSimulator:
    'https://lh3.googleusercontent.com/aida/ALJJyrDPPX7qny1P1zZ1s3kJFF_mu8DOFim6gD3eRBcXItAbanipXEoRlM39FQW23TpqZnA_8ELpE2sODkC20P7XlVbNCLpAotVM1rMJ-OC63gyh-LzjxPV3M6U2yp6WDyCpGZeWoxl_DJkbakEfBpfKrh4RGJ_-HkZqSvp8v1dQB3EjsADCyvsaa8lrAJX7lWb4kzR-OlVeQKntl7RBnJGz0j2HGPyT--yKBpeeMlYESMcc6nLfPTZUVLwWdo1yDRVW',
  commencement:
    'https://lh3.googleusercontent.com/aida/ALJJyrA4S4X_hodFotvN7zYy7xI9lGIEExxCEizRjqsHNWlOfyhYDlFZcV64WChQ6ZUxxAOPiYuuPkuLI-oC1vpFsA9uuub_EC6hLXzJuGdldH9qr2ib5zf2Tt59PItFg5_9ZPGNgvSzmGauyo4w8RYzuX1qzifTB1XBIFtRncywHGh-o3e1HEGUJ2u-H8j3CLbfEYWMYGNlP2iTdIyoyFjJ3Yo93Y2DyG-rUU92ORBY-0XIGNMABdnR9op2gJz11xEq8A4',
  athleticsSailing:
    'https://lh3.googleusercontent.com/aida/ALJJyrCn0aZjI7vDYkIhcxuzuXfdhsZ3Y5n60zt6CkGEH-oB6sb1IJjNdKK-rznBWoKzwreuFdFaASXGWw3qBlNyqWtu35tpfIewyVHBhsawuoCWzHy9nxdBjLoQbkBYfRb9wHrO1WGXnkiycji9InLp_mm0-aNh9PrUp2pMa4o6Y_dCj_tVrSIy6kzFQGgL58urS_ox0waUe0OpIahmZvH-NDPHtEmIQ01cGddFV5DG2709jB3ErS1VFSgBQy6T',
  regimentalParade:
    'https://lh3.googleusercontent.com/aida/ALJJyrCUwz4pqkZ-XOUfG6P5nXHsyyAf_uGbqKKBu4nCjqxNHTUXi80zP8gbsuPDyc0Pd1FMvcGVP3EpLkvxGL2xJpnWBLti9CBUT0kvpn1uxlK9wv9DOh6XDpXVfeqv2OqsDD12OTWkKKW9lRDwF9EHIQq1nrgXb7glotcvBqcgcz6OZQ4Vo9h-2635guKwghmMyhDlRlp_oyYR_4NYd6K2zlF9-xdFsDw307UCrqYJfiKmDOdzT8-a84L2Yo4',
  seaYearVessel:
    'https://lh3.googleusercontent.com/aida/ALJJyrBGlNxTZRhE4pTQbDBjylykN_P-ARdPI9qURp2I9A8BTzkj2MycfeDJwweDggHIMo3ZkQRIA3jkepGJUiKrNwju1BJ4RztCCAsRMDuV9CRZ9OakdpRBTvLc1mBiwzdbexk3hwma_UImtCJpVbZ3nHEPDKl1pVHprJZ8jKG9leGnRRdoXbLVQITA_iJdP_W9oBBAevLSUUmA4hg1frqS9YqVeqhxkJXmtgYuUzzUFMNBYtjiJfoxI15RaQ',
  barstowMansion:
    'https://lh3.googleusercontent.com/aida/ALJJyrA0yz_ciEdTxc9VHoyfxUXS_3ABFt4PkR1C_WuvNvC-FP7TLD6GbmWztHl7p60LfhnOePXVzS9-ReeLTFJJ0h2U84Ryd0BPHzsbMUm72BaRj1dEw6j5VTIDH015b34Mpm9ZqhYJ3yxeBKiI4qSj6LJ9ehn-_wVBdcy8u-_2vAYmM11777Hc7z6vtOMGbB95Tw_CCYYa9Jmms-lgpTE93cx_X6A595FEGTNey8Se4TgWFuVY_I0LbnLu',
  malloryPier:
    'https://lh3.googleusercontent.com/aida/ALJJyrBiTNTbBenNXK0pTdNZwtMLg4qeskJFHnNXO6gd9SdiuVLT5Au_L_hsp4H_yC6CpvGH4dZRzvBfiJGgNngFqveNuKhT54HtEqhfwJRO8KaBVSkqKDH3C34ZGxh3KTV3q24kcaUhEeqFKyJKKUHrF61mZirM7TA3LykzxDTzqCvVKEUiLHDu1Cy2jRk2yoivEWbbSegbttoVB5smP5hlOrBY96-6_8nH6ZN8prl5b5Y7PiX6PrrZGLfsIw',
  blandLibrary:
    'https://lh3.googleusercontent.com/aida/ALJJyrCo5qQyVI7fa-RzZtZrj3ELbcy8Lhd-jtfxNlZeNcJaxcake6g07ow2jQ1SBCmrixI-VG_7w9-1bQYba_qewnT0c1XQALwFw2hW1QL9RI_LYfkM1JXubGKYbkh1UKjSewRZKVbhW5_ah-OcTnplxJUY_M3uTksP0RwX3TAfjjmc74UZFVAs3TKa0qdo7WFGaVSbG8VOqedWxMBYB0zTmw5h2glbfvbycqBDSuvC0NOKnEbeDk-8KA',
  alumniVisitorsHero: '/assets/aistudio/image_1_f5aaa700.png',
  marinersSailing:
    'https://lh3.googleusercontent.com/aida/ALJJyrCYxszEs1iyX_Cw2r6oYBC07pNWSHYQD0Qt_RRdYVIJBL4aV-TUhe97sUSfJuVnaNNxVnuLzYcnpu9J0LHtxU6Ibc6wWydK5R3QqI-79JhQpjauW-2anS1UDqjlwGnncqbBCtVM4uEkxl_RDD7qJm47oXBn_gjw2IQytMTCD7xZz5kmYO1vKjoylb2gt2mIuq3J5kYUCmThOQbJ-unTfNAFCQEjJ-gECat4_N_dyVAa5htgvGJIntH_Xnoq',
} as const;

export interface NavItemConfig {
  label: string;
  to: RoutePath;
  alignRight?: boolean;
  children: { label: string; to: RoutePath }[];
}

export const NAV_ITEMS: NavItemConfig[] = [
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'Mission & Overview', to: '/about' },
      { label: 'Campus Leadership & History', to: '/about/leadership' },
      { label: 'Newsroom & Calendar', to: '/about/newsroom' },
      { label: 'Alumni, Parents & Visitor Guide', to: '/about/alumni-visitors' },
    ],
  },
  {
    label: 'Admissions',
    to: '/admissions',
    children: [
      { label: 'Admissions Overview', to: '/admissions' },
      { label: '8 Steps to Admission', to: '/admissions/steps' },
      { label: 'Service Obligation', to: '/admissions/steps' },
      { label: 'Request Info & Apply', to: '/admissions/apply' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    children: [
      { label: 'Curriculum & Degrees', to: '/academics' },
      { label: 'Academic Departments', to: '/academics' },
      { label: 'Programs & Course Catalog', to: '/academics/programs' },
      { label: 'Bland Memorial Library', to: '/academics/programs' },
    ],
  },
  {
    label: 'Regimental Life',
    to: '/regimental-life',
    children: [
      { label: 'Barracks Life & Daily Schedule', to: '/regimental-life' },
      { label: 'Honor Board & Regiment', to: '/regimental-life/honor-board' },
      { label: 'Color Guard, Band & EMS', to: '/regimental-life/honor-board' },
    ],
  },
  {
    label: 'Athletics',
    to: '/athletics',
    children: [
      { label: 'Athletics Overview', to: '/athletics' },
      { label: 'Mariners Varsity & Club Sports', to: '/athletics/mariners-sports' },
      { label: 'Yocum Sailing Center', to: '/waterfront/fleet' },
    ],
  },
  {
    label: 'Sea Year',
    to: '/sea-year',
    alignRight: true,
    children: [
      { label: 'Sea Year Overview', to: '/sea-year' },
      { label: 'Vessels & Schedule', to: '/sea-year/vessels' },
      { label: 'Life & Coursework at Sea', to: '/sea-year/vessels' },
    ],
  },
  {
    label: 'Waterfront',
    to: '/waterfront',
    alignRight: true,
    children: [
      { label: 'Waterfront Overview', to: '/waterfront' },
      { label: 'Our Fleet & Facilities', to: '/waterfront/fleet' },
      { label: 'Yocum Sailing Center', to: '/waterfront/fleet' },
    ],
  },
];

export interface AcademicProgram {
  id: string;
  title: string;
  shortDesc: string;
  catalogDesc: string;
  license: string;
  track: 'engine' | 'deck';
  icon: string;
  credits: string;
}

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'marine-eng-systems',
    title: 'Marine Engineering Systems',
    shortDesc: 'Emphasizing marine engineering design',
    catalogDesc:
      'ABET-accredited engineering design degree covering marine propulsion, naval architecture, and thermodynamics.',
    license: 'USCG 3rd Assistant Engineer',
    track: 'engine',
    icon: 'engineering',
    credits: '164 Quarter Credits · ABET',
  },
  {
    id: 'marine-eng-shipyard',
    title: 'Marine Engineering & Shipyard Management',
    shortDesc: 'Managing shipyards and large engineering endeavors',
    catalogDesc:
      'Prepares officers to manage shipyard construction, vessel repair, and complex maritime industrial operations.',
    license: 'USCG 3rd Assistant Engineer',
    track: 'engine',
    icon: 'precision_manufacturing',
    credits: '162 Quarter Credits · ABET',
  },
  {
    id: 'marine-eng',
    title: 'Marine Engineering',
    shortDesc: 'Focused on shipboard engineering operations',
    catalogDesc:
      'Focused on shipboard engineering operations, diesel/steam/gas turbine plants, and electrical systems.',
    license: 'USCG 3rd Assistant Engineer',
    track: 'engine',
    icon: 'settings',
    credits: '158 Quarter Credits · MSCHE',
  },
  {
    id: 'marine-transportation',
    title: 'Marine Transportation',
    shortDesc: 'Combining nautical science and maritime business management',
    catalogDesc:
      'Combines nautical science, celestial and electronic navigation, and maritime business management.',
    license: 'USCG 3rd Mate Unlimited',
    track: 'deck',
    icon: 'explore',
    credits: '156 Quarter Credits · MSCHE',
  },
  {
    id: 'maritime-logistics',
    title: 'Maritime Logistics and Security',
    shortDesc: 'Combining nautical science and logistics and security management',
    catalogDesc:
      'Combines nautical science with global supply-chain logistics, port security, and intermodal operations.',
    license: 'USCG 3rd Mate Unlimited',
    track: 'deck',
    icon: 'shield',
    credits: '156 Quarter Credits · MSCHE',
  },
];

export const ACADEMIC_DEPARTMENTS = [
  {
    name: 'Marine Engineering',
    desc: 'Propulsion, thermodynamics, electrical systems, and shipyard management.',
  },
  {
    name: 'Marine Transportation',
    desc: 'Nautical science, celestial & electronic navigation, and maritime law.',
  },
  {
    name: 'Mathematics and Science',
    desc: 'Applied calculus, physics, chemistry, and naval science foundations.',
  },
  {
    name: 'Humanities',
    desc: 'Maritime history, ethics, leadership communication, and comparative culture.',
  },
  {
    name: 'Naval Science',
    desc: 'Strategic sealift, naval operations, and officer commissioning preparation.',
  },
  {
    name: 'Physical Education & Athletics',
    desc: 'Water safety, survival swimming, and physical readiness.',
  },
];

export const FOUR_YEAR_PROGRESSION = [
  {
    year: 'Fourth Class (Plebe) Year',
    desc: 'Transition from high school to Academy midshipman: endurance, time management, and foundational STEM.',
  },
  {
    year: 'Third & Second Class (Sea Year)',
    desc: 'Practical shipboard training sailing global trade routes aboard U.S.-flag commercial and military vessels.',
  },
  {
    year: 'First Class (Senior) Year',
    desc: 'Fine-tuning classroom and at-sea skills, USCG license exams, and regimental command leadership.',
  },
];

export interface AdmissionStep {
  number: number;
  title: string;
  overviewDesc: string;
  checklistDesc: string;
}

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    number: 1,
    title: 'Confirm Eligibility',
    overviewDesc: 'Verify U.S. citizenship, age (17–25), and unmarried status requirements.',
    checklistDesc: 'U.S. citizen, 17–25 years old, good moral character.',
  },
  {
    number: 2,
    title: 'Get Started',
    overviewDesc: 'Create your USMMA Application Portal account and Login.gov credentials.',
    checklistDesc: 'Create Login.gov and USMMA Portal accounts.',
  },
  {
    number: 3,
    title: 'Apply for a Nomination',
    overviewDesc: 'Request a congressional nomination from your U.S. Representative or Senators.',
    checklistDesc: 'Request Congressional nomination from your state.',
  },
  {
    number: 4,
    title: 'College Entrance Exams',
    overviewDesc: 'Submit official SAT or ACT scores directly to USMMA Admissions.',
    checklistDesc: 'Submit SAT or ACT scores directly to USMMA.',
  },
  {
    number: 5,
    title: 'Transcripts',
    overviewDesc: 'Provide high school and any college transcripts demonstrating STEM readiness.',
    checklistDesc: 'High school & college STEM coursework records.',
  },
  {
    number: 6,
    title: 'Candidate Fitness Assessment',
    overviewDesc: 'Complete the standardized physical fitness evaluation.',
    checklistDesc: 'Basketball throw, pull-ups, shuttle run, 1-mile run.',
  },
  {
    number: 7,
    title: 'Medical Exam',
    overviewDesc: 'Pass DoDMERB medical qualification and Coast Guard mariner standards.',
    checklistDesc: 'DoDMERB & USCG merchant mariner physical.',
  },
  {
    number: 8,
    title: 'Complete Your Online Application',
    overviewDesc: 'Submit essays, recommendations, and final portal forms by February 1.',
    checklistDesc: 'Submit all essays and recommendations by Feb 1.',
  },
];

export type NewsCategory = 'all' | 'alumni' | 'families' | 'governance';

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
  fullText: string;
  audienceLabel: string;
  category: Exclude<NewsCategory, 'all'>;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'grad-email',
    date: 'December 22, 2026',
    title: 'USMMA Graduate Email Accounts: Support Ending June 30, 2027',
    summary:
      'Alumni and Class of 2026 graduates should migrate @usmma.edu forwarding addresses before the transition deadline.',
    fullText:
      'The Office of Information Technology advises all alumni and Class of 2026 graduates using legacy @usmma.edu forwarding accounts to update their personal contact records with the USMMA Alumni Association and Foundation and migrate critical correspondence before June 30, 2027.',
    audienceLabel: 'Audience: Alumni',
    category: 'alumni',
  },
  {
    id: 'bov-nov-2026',
    date: 'November 12, 2026',
    title: 'Board of Visitors (BOV) Meeting, Nov 12th, 2026',
    summary:
      'Public session reviewing academic accreditation, infrastructure modernization, and Sea Year safety oversight.',
    fullText:
      'Pursuant to federal advisory guidelines, the U.S. Merchant Marine Academy Board of Visitors convened at Kings Point on November 12, 2026. Agenda items included MSCHE and ABET accreditation readiness, Mallory Pier waterfront modernization, and ongoing Sea Year safety compliance reviews.',
    audienceLabel: 'Audience: Governance',
    category: 'governance',
  },
  {
    id: 'parents-weekend',
    date: 'August 19, 2026',
    title: "Upcoming Parents' Weekend at Kings Point",
    summary:
      'Formal regimental parade on Tomb Field, barracks open house, and waterfront demonstrations for midshipmen families.',
    fullText:
      "Midshipmen families are invited to Kings Point for the annual Parents' Weekend celebration. Highlights include the formal Regimental Review on Tomb Field, open house tours of Delano Hall and barracks, waterfront vessel demonstrations aboard T/V Kings Pointer, and faculty briefings.",
    audienceLabel: 'Audience: Parents & Families',
    category: 'families',
  },
  {
    id: 'commencement-90',
    date: 'June 22, 2026',
    title:
      'U.S. Merchant Marine Academy Graduates 188 Merchant Marine and Military Officers at 90th Commencement',
    summary:
      'Graduates received Bachelor of Science degrees, USCG licenses, and Armed Forces officer commissions.',
    fullText:
      'At the 90th Commencement ceremony on Tomb Field, 188 midshipmen earned Bachelor of Science degrees alongside unlimited U.S. Coast Guard licenses as Third Mates or Third Assistant Engineers and commissions as officers across the U.S. Armed Forces Reserve and active duty branches.',
    audienceLabel: 'Audience: Alumni & Families',
    category: 'alumni',
  },
  {
    id: 'commencement-stream',
    date: 'June 18, 2026',
    title: '90th Commencement Livestream Announcement',
    summary:
      'Broadcast schedule and program guide for families and maritime partners unable to attend in person.',
    fullText:
      'Families, friends, and maritime industry partners unable to travel to Kings Point may watch the full 90th Commencement broadcast online. Pre-ceremony coverage begins 30 minutes prior to the procession of the Regiment of Midshipmen onto Tomb Field.',
    audienceLabel: 'Audience: Parents & Families',
    category: 'families',
  },
];

export const DAILY_SCHEDULE = [
  { time: '0615–0730', task: 'Breakfast (Delano Hall)' },
  { time: '0630–0710', task: 'Room Inspection' },
  { time: '0710', task: 'Morning Colors Formation' },
  { time: '0730–1140', task: 'Morning Classes' },
  { time: '1150', task: 'Lunch Muster & Formation' },
  { time: '1230–1535', task: 'Afternoon Classes & Labs' },
  { time: '1600–1900', task: 'Athletics & Extracurricular Activities' },
  { time: '1730–1930', task: 'Evening Meal' },
  { time: '2000–2300', task: 'Evening Study Period' },
];

export interface SearchEntry {
  title: string;
  section: string;
  description: string;
  to: RoutePath;
}

export const SEARCH_INDEX: SearchEntry[] = [
  { title: 'Home', section: 'Academy', description: 'Kings Point federal service academy overview.', to: '/' },
  { title: 'About USMMA', section: 'About', description: 'Mission, credentials, and fourth arm of defense.', to: '/about' },
  { title: 'Leadership, History & Accreditation', section: 'About', description: 'Superintendent, Battle Standard, MSCHE, ABET, and American Merchant Marine Museum.', to: '/about/leadership' },
  { title: 'Newsroom & Academy Calendar', section: 'About', description: 'Board of Visitors, Commencement, Parents Weekend, and alumni notices.', to: '/about/newsroom' },
  { title: 'Alumni, Parents & Visitor Guide', section: 'About', description: 'Parents Association, Babson Center AAF, Vickery Gate access, and 2025 Campus Modernization Plan.', to: '/about/alumni-visitors' },
  { title: 'Admissions Overview', section: 'Admissions', description: 'Class of 2031 deadlines, eligibility, and application guidance.', to: '/admissions' },
  { title: '8 Steps to Admission & Service Obligation', section: 'Admissions', description: 'Interactive application readiness checklist and post-graduation commitments.', to: '/admissions/steps' },
  { title: 'Request Information & Apply', section: 'Admissions', description: 'Applicant pathway selector and admissions inquiry packet form.', to: '/admissions/apply' },
  { title: 'Academics Overview', section: 'Academics', description: 'Academic departments and four-year progression from Plebe to Senior year.', to: '/academics' },
  { title: 'Programs & Course Catalog', section: 'Academics', description: 'Five ABET/MSCHE-accredited majors and Bland Memorial Library.', to: '/academics/programs' },
  { title: 'Marine Engineering Systems', section: 'Academics', description: 'USCG 3rd Assistant Engineer · Design degree.', to: '/academics/programs' },
  { title: 'Marine Transportation', section: 'Academics', description: 'USCG 3rd Mate Unlimited · Nautical science and business.', to: '/academics/programs' },
  { title: 'Maritime Logistics and Security', section: 'Academics', description: 'USCG 3rd Mate Unlimited · Global supply chains and port security.', to: '/academics/programs' },
  { title: 'Regimental Life', section: 'Regimental Life', description: 'Daily schedule, INDOC, uniforms, barracks life, and 40+ clubs.', to: '/regimental-life' },
  { title: 'Honor Board & Regiment', section: 'Regimental Life', description: 'Honor Oath, Honor Board hearings, Color Guard, Drill Team, EMS Squad, and Regimental Band.', to: '/regimental-life/honor-board' },
  { title: 'Athletics Overview', section: 'Athletics', description: '19 NCAA Division III varsity programs and waterfront sports.', to: '/athletics' },
  { title: 'Mariners Varsity & Club Sports', section: 'Athletics', description: "Football & Secretaries' Cup, Skyline/NEWMAC varsity, Sailing, Crew, Rugby, and Pistol.", to: '/athletics/mariners-sports' },
  { title: 'Sea Year Overview', section: 'Sea Year', description: '300+ days at sea visiting up to 18 foreign countries.', to: '/sea-year' },
  { title: 'Vessels, Schedule & Life at Sea', section: 'Sea Year', description: 'Container, Ro-Ro, Tanker, LNG, MSC Fleet, and 8-3-7 trimester schedule.', to: '/sea-year/vessels' },
  { title: 'Waterfront Overview', section: 'Waterfront', description: 'Mallory Pier, Crowninshield Pier, and STCW cold-water training.', to: '/waterfront' },
  { title: 'Our Fleet & Waterfront Facilities', section: 'Waterfront', description: 'T/V Kings Pointer, lifeboats, fast rescue craft, and Yocum Sailing Center.', to: '/waterfront/fleet' },
];

export const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'United States Merchant Marine Academy',
  '/about': 'About USMMA | U.S. Merchant Marine Academy',
  '/about/leadership': 'Leadership & History | U.S. Merchant Marine Academy',
  '/about/newsroom': 'Newsroom & Calendar | U.S. Merchant Marine Academy',
  '/about/alumni-visitors': 'Alumni, Parents & Visitor Guide | U.S. Merchant Marine Academy',
  '/admissions': 'Admissions | U.S. Merchant Marine Academy',
  '/admissions/steps': '8 Steps to Admission & Requirements | U.S. Merchant Marine Academy',
  '/admissions/apply': 'Request Information & Apply | U.S. Merchant Marine Academy',
  '/academics': 'Academics | U.S. Merchant Marine Academy',
  '/academics/programs': 'Programs & Course Catalog | U.S. Merchant Marine Academy',
  '/regimental-life': 'Regimental Life | U.S. Merchant Marine Academy',
  '/regimental-life/honor-board': 'Honor Board & Regiment | U.S. Merchant Marine Academy',
  '/athletics': 'Athletics | U.S. Merchant Marine Academy',
  '/athletics/mariners-sports': 'Mariners Varsity & Club Sports | U.S. Merchant Marine Academy',
  '/sea-year': 'Sea Year | U.S. Merchant Marine Academy',
  '/sea-year/vessels': 'Vessels & Life at Sea | U.S. Merchant Marine Academy',
  '/waterfront': 'Waterfront | U.S. Merchant Marine Academy',
  '/waterfront/fleet': 'Our Fleet & Facilities | U.S. Merchant Marine Academy',
};
