import type { PageId } from '../types/college';

export const COLLEGE_IDENTITY = {
  name: 'BALURGHAT COLLEGE',
  shortName: 'Balurghat College',
  established: 'Established in 1948',
  affiliation: 'Affiliated to University of Gour Banga',
  location: 'Balurghat, Dakshin Dinajpur, West Bengal — 733101',
  phone: '03522-55251',
  emailPlaceholder: 'office@balurghatcollege.ac.in',
  emailNote: 'Official email address (editable institutional placeholder)',
  principalNamePlaceholder: 'Office of the Principal (Name to be updated)',
  principalDesignation: 'Principal, Balurghat College'
} as const;

export interface HeaderActionCard {
  id: string;
  label: string;
  sublabel: string;
  noticeId: string;
  pageId: PageId;
  accentVariant: 'teal' | 'royal' | 'navy' | 'sky' | 'indigo';
}

export const HEADER_ACTION_CARDS: HeaderActionCard[] = [
  {
    id: 'card-centralised-admission',
    label: 'Centralised Admission 2026',
    sublabel: 'UG Registration & Guidelines',
    noticeId: 'notice-centralised-admission-2026',
    pageId: 'admissions',
    accentVariant: 'teal'
  },
  {
    id: 'card-pg-admission',
    label: 'PG Admission 2026',
    sublabel: 'M.A. / M.Sc. / M.Com.',
    noticeId: 'notice-pg-admission-2026',
    pageId: 'admissions',
    accentVariant: 'royal'
  },
  {
    id: 'card-provisional-cert',
    label: 'Provisional Certificate Form (M.A./M.Sc. 2019–24)',
    sublabel: 'Examination & Verification Desk',
    noticeId: 'notice-provisional-cert-2019-24',
    pageId: 'student-corner',
    accentVariant: 'navy'
  },
  {
    id: 'card-abc-id',
    label: 'Submitting ABC ID',
    sublabel: 'NEP 2020 Credit Bank',
    noticeId: 'notice-abc-id-submission',
    pageId: 'student-corner',
    accentVariant: 'sky'
  },
  {
    id: 'card-cancellation-format',
    label: 'Admission Cancellation Format',
    sublabel: 'Standard Application Form',
    noticeId: 'notice-admission-cancellation-format',
    pageId: 'admissions',
    accentVariant: 'indigo'
  }
];

export interface NavDropdownItem {
  label: string;
  pageId: PageId;
  sectionAnchor?: string;
}

export interface NavItem {
  id: string;
  label: string;
  pageId: PageId;
  dropdown?: NavDropdownItem[];
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { id: 'nav-home', label: 'Home', pageId: 'home' },
  {
    id: 'nav-about',
    label: 'About Us',
    pageId: 'about',
    dropdown: [
      { label: 'College History & Heritage (Est. 1948)', pageId: 'about', sectionAnchor: 'history' },
      { label: 'Vision & Mission', pageId: 'about', sectionAnchor: 'vision' },
      { label: "Principal's Message", pageId: 'about', sectionAnchor: 'principal' },
      { label: 'University Affiliation', pageId: 'about', sectionAnchor: 'affiliation' }
    ]
  },
  {
    id: 'nav-administration',
    label: 'Administration',
    pageId: 'administration',
    dropdown: [
      { label: 'Governing Body', pageId: 'administration', sectionAnchor: 'governing-body' },
      { label: 'Administrative Office', pageId: 'administration', sectionAnchor: 'office' },
      { label: 'Grievance Redressal Cell', pageId: 'grievance' },
      { label: 'Contact & Helpdesk', pageId: 'contact' }
    ]
  },
  {
    id: 'nav-academics',
    label: 'Academics',
    pageId: 'academics',
    dropdown: [
      { label: 'Academic Departments', pageId: 'academics', sectionAnchor: 'departments' },
      { label: 'Undergraduate Courses', pageId: 'academics', sectionAnchor: 'ug-courses' },
      { label: 'Postgraduate Courses', pageId: 'academics', sectionAnchor: 'pg-courses' },
      { label: 'Faculty Directory', pageId: 'academics', sectionAnchor: 'faculty' },
      { label: 'Academic Calendar', pageId: 'academics', sectionAnchor: 'calendar' }
    ]
  },
  {
    id: 'nav-admissions',
    label: 'Admissions',
    pageId: 'admissions',
    dropdown: [
      { label: 'Centralised UG Admission 2026', pageId: 'admissions', sectionAnchor: 'ug-admission' },
      { label: 'Postgraduate Admission 2026', pageId: 'admissions', sectionAnchor: 'pg-admission' },
      { label: 'Online Admission Guidelines', pageId: 'admissions', sectionAnchor: 'guidelines' },
      { label: 'Merit Lists & Counselling', pageId: 'admissions', sectionAnchor: 'merit-list' },
      { label: 'Admission Cancellation Format', pageId: 'admissions', sectionAnchor: 'cancellation' }
    ]
  },
  {
    id: 'nav-research',
    label: 'Research',
    pageId: 'research',
    dropdown: [
      { label: 'Research & Academic Cell', pageId: 'research' },
      { label: 'Seminars & Symposia', pageId: 'activities', sectionAnchor: 'seminars' }
    ]
  },
  {
    id: 'nav-activities',
    label: 'Activities',
    pageId: 'activities',
    dropdown: [
      { label: 'Photo Gallery', pageId: 'activities', sectionAnchor: 'gallery' },
      { label: 'Cultural Programs', pageId: 'activities', sectionAnchor: 'cultural' },
      { label: 'Seminars & Workshops', pageId: 'activities', sectionAnchor: 'seminars' },
      { label: 'Annual Functions', pageId: 'activities', sectionAnchor: 'annual' }
    ]
  },
  {
    id: 'nav-student-corner',
    label: 'Student Corner',
    pageId: 'student-corner',
    dropdown: [
      { label: 'Student Login Portal', pageId: 'student-login' },
      { label: 'Student Notices & Circulars', pageId: 'notices' },
      { label: 'Examination Results', pageId: 'student-corner', sectionAnchor: 'results' },
      { label: 'Scholarships', pageId: 'student-corner', sectionAnchor: 'scholarships' },
      { label: 'Submitting ABC ID', pageId: 'student-corner', sectionAnchor: 'abc-id' },
      { label: 'Student Support Desk', pageId: 'student-corner', sectionAnchor: 'support' }
    ]
  },
  { id: 'nav-naac', label: 'NAAC SSR', pageId: 'naac' },
  { id: 'nav-iqac', label: 'IQAC', pageId: 'iqac' },
  { id: 'nav-library', label: 'Library', pageId: 'library' },
  { id: 'nav-nss-ncc', label: 'NSS & NCC', pageId: 'nss-ncc' },
  { id: 'nav-alumni', label: 'Alumni', pageId: 'alumni' }
];

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaPage: PageId;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-main-building',
    image: '/src/assets/images/hero_campus_building_1796629823146.jpg',
    alt: 'Balurghat College main heritage academic building and campus lawn',
    eyebrow: 'Established in 1948 · Affiliated to University of Gour Banga',
    title: 'Welcome to Balurghat College',
    subtitle:
      'Over seven decades of higher education, academic discipline, and inclusive regional scholarship in Dakshin Dinajpur, West Bengal.',
    primaryCtaLabel: 'Centralised Admission 2026',
    primaryCtaPage: 'admissions'
  },
  {
    id: 'slide-central-library',
    image: '/src/assets/images/hero_campus_library_1796629822941.jpg',
    alt: 'Balurghat College Central Library reading hall and academic collection',
    eyebrow: 'Central Library & Digital Learning Commons',
    title: 'Empowering Scholarship Through Resources',
    subtitle:
      'Extensive print volumes, INFLIBNET N-LIST e-journals, and dedicated reading rooms supporting Arts, Science, and Commerce learners.',
    primaryCtaLabel: 'Explore Central Library',
    primaryCtaPage: 'library'
  },
  {
    id: 'slide-science-lab',
    image: '/src/assets/images/hero_science_lab_1796629823572.jpg',
    alt: 'Undergraduate and postgraduate science laboratory facilities at Balurghat College',
    eyebrow: 'Arts, Science & Commerce Programmes',
    title: 'Modern Laboratories & Academic Inquiry',
    subtitle:
      'Structured Undergraduate (NEP 2020) and Postgraduate curriculum guided by qualified faculty under University of Gour Banga.',
    primaryCtaLabel: 'Explore Academic Programmes',
    primaryCtaPage: 'academics'
  }
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'College Campus' | 'College Events' | 'Cultural Programs' | 'Seminars' | 'Annual Functions';
  image: string;
  caption: string;
  year: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Main Heritage Academic Block',
    category: 'College Campus',
    image: '/src/assets/images/hero_campus_building_1796629823146.jpg',
    caption: 'Administrative and academic heritage wing overlooking the central college lawn.',
    year: 'Campus Archive'
  },
  {
    id: 'gal-2',
    title: 'Central Library Reading Room',
    category: 'College Campus',
    image: '/src/assets/images/hero_campus_library_1796629822941.jpg',
    caption: 'Quiet reading and reference facility accessible to UG and PG students.',
    year: 'Library Wing'
  },
  {
    id: 'gal-3',
    title: 'Departmental Science Laboratory',
    category: 'College Events',
    image: '/src/assets/images/hero_science_lab_1796629823572.jpg',
    caption: 'Practical laboratory sessions and instrumentation demonstrations for science students.',
    year: 'Science Block'
  },
  {
    id: 'gal-4',
    title: 'Academic Seminar & Symposium Hall',
    category: 'Seminars',
    image: '/src/assets/images/gallery_seminar_hall_1796629824239.jpg',
    caption: 'IQAC and departmental seminar sessions featuring faculty and visiting scholars.',
    year: 'Auditorium'
  },
  {
    id: 'gal-5',
    title: 'Campus Courtyard & Student Gatherings',
    category: 'Cultural Programs',
    image: '/src/assets/images/gallery_cultural_quad_1796629824293.jpg',
    caption: 'Seasonal campus gardens hosting cultural observances and student activities.',
    year: 'Quadrangle'
  },
  {
    id: 'gal-6',
    title: 'Annual Convocation & Foundation Day',
    category: 'Annual Functions',
    image: '/src/assets/images/gallery_seminar_hall_1796629824239.jpg',
    caption: 'Annual academic assembly celebrating student achievement and institutional heritage since 1948.',
    year: 'Annual Event'
  }
];

export interface ImportantLinkItem {
  id: string;
  title: string;
  description: string;
  pageId?: PageId;
  externalUrl?: string;
}

export const IMPORTANT_LINKS: ImportantLinkItem[] = [
  {
    id: 'link-naac',
    title: 'NAAC',
    description: 'Accreditation status, Self-Study Report (SSR), and institutional quality benchmarks.',
    pageId: 'naac'
  },
  {
    id: 'link-iqac',
    title: 'IQAC',
    description: 'Internal Quality Assurance Cell, AQAR archives, and academic audit initiatives.',
    pageId: 'iqac'
  },
  {
    id: 'link-nirf',
    title: 'NIRF',
    description: 'National Institutional Ranking Framework disclosures and annual data reports.',
    pageId: 'nirf'
  },
  {
    id: 'link-nss',
    title: 'NSS',
    description: 'National Service Scheme community outreach, literacy drives, and campus camps.',
    pageId: 'nss-ncc'
  },
  {
    id: 'link-ncc',
    title: 'NCC',
    description: 'National Cadet Corps training, discipline, and national integration programmes.',
    pageId: 'nss-ncc'
  },
  {
    id: 'link-ugb',
    title: 'University of Gour Banga',
    description: 'Affiliating state university portal for syllabus, registration, and exam notices.',
    externalUrl: 'https://www.ugb.ac.in'
  },
  {
    id: 'link-alumni',
    title: 'Alumni Association',
    description: 'Registered graduate community connecting former students with campus heritage.',
    pageId: 'alumni'
  }
];

export const ACADEMIC_CALENDAR_HIGHLIGHTS = [
  { term: 'Odd Semester Commencement', window: 'July – August (Tentative / As per UGB)', scope: 'UG & PG Classes' },
  { term: 'Internal Assessment Cycle I', window: 'September – October', scope: 'All Departments' },
  { term: 'Odd Semester End-Term Examinations', window: 'December – January', scope: 'University of Gour Banga' },
  { term: 'Even Semester Commencement', window: 'February', scope: 'UG & PG Classes' },
  { term: 'Annual Cultural & Sports Week', window: 'January – February', scope: 'Campus-wide' },
  { term: 'Even Semester End-Term Examinations', window: 'June – July', scope: 'University of Gour Banga' }
];
