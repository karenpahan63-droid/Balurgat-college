import type { DepartmentItem, NoticeItem, PageId } from '../types/college';

export interface SearchablePageEntry {
  id: PageId;
  title: string;
  subtitle: string;
  keywords: string[];
}

export const OFFICIAL_NOTICES: NoticeItem[] = [
  {
    id: 'notice-centralised-admission-2026',
    refNo: 'BC/ADM/2026/01 [Placeholder Ref]',
    title: 'Centralised Admission 2026 — UG Registration & Merit Schedule',
    category: 'Admissions',
    date: '2026-06-12',
    summary:
      'Guidelines and portal instructions for candidates applying to Undergraduate (B.A. / B.Sc. / B.Com.) programmes under the West Bengal Centralised Admission Portal for the 2026–27 academic session.',
    body: [
      'Applications for Undergraduate admission to Balurghat College (affiliated to University of Gour Banga) for the 2026–27 academic session are processed through the official West Bengal Centralised Admission Portal.',
      'Candidates are advised to keep scanned copies of their 10+2 marksheet, Madhyamik admit card, category certificate (if applicable), and Academic Bank of Credits (ABC) ID ready prior to document verification.',
      'Official dates, merit list publication windows, and physical verification schedules will be updated here by the College Admission Committee as per Higher Education Department notifications.'
    ],
    isFlash: true,
    targetActionLabel: 'View UG Admission Guidelines',
    targetPageId: 'admissions',
    isPlaceholder: true
  },
  {
    id: 'notice-pg-admission-2026',
    refNo: 'BC/PG-ADM/2026/02 [Placeholder Ref]',
    title: 'PG Admission 2026 — M.A. / M.Sc. / M.Com. Application Notification',
    category: 'Admissions',
    date: '2026-07-04',
    summary:
      'Information bulletin for Postgraduate admissions at Balurghat College under University of Gour Banga norms for the upcoming academic year.',
    body: [
      'Eligible graduates from recognized universities may apply for Postgraduate programmes offered at Balurghat College upon publication of the University of Gour Banga PG admission schedule.',
      'Prospective applicants should review seat intake, eligibility criteria, and reservation guidelines in the Admissions section. Official portal links will be published once activated by the Admission Cell.'
    ],
    isFlash: true,
    targetActionLabel: 'View PG Admission Details',
    targetPageId: 'admissions',
    isPlaceholder: true
  },
  {
    id: 'notice-provisional-cert-2019-24',
    refNo: 'BC/EXAM/2026/03 [Placeholder Ref]',
    title: 'Provisional Certificate Form (M.A./M.Sc. 2019–24)',
    category: 'Examinations',
    date: '2026-05-28',
    summary:
      'Application procedure and verification checklist for Postgraduate students of the 2019–24 batches requesting Provisional Certificates.',
    body: [
      'Former Postgraduate students (M.A. / M.Sc. batches 2019–2024) requiring a Provisional Certificate must submit the prescribed application form along with final semester marksheets and library clearance.',
      'Forms are accepted at the College Administrative Office during working hours (10:30 AM – 4:00 PM on working days). Verification status updates can be requested via the Student Support desk.'
    ],
    isFlash: true,
    targetActionLabel: 'Open Examination & Form Info',
    targetPageId: 'student-corner',
    isPlaceholder: true
  },
  {
    id: 'notice-abc-id-submission',
    refNo: 'BC/UGB/ABC/2026/04 [Placeholder Ref]',
    title: 'Submitting ABC ID (Academic Bank of Credits) — Mandatory Notice',
    category: 'Circulars',
    date: '2026-05-19',
    summary:
      'Instructions for enrolled Undergraduate and Postgraduate students regarding generation and submission of DigiLocker Academic Bank of Credits (ABC) ID.',
    body: [
      'In accordance with UGC and University of Gour Banga directives under NEP 2020, all enrolled students must generate their 12-digit Academic Bank of Credits (ABC) ID via DigiLocker / NAD portal.',
      'Students should verify that their name, date of birth, and University registration details match their college records before submitting the ABC ID to the College Office or designated student portal.'
    ],
    isFlash: true,
    targetActionLabel: 'View ABC ID Instructions',
    targetPageId: 'student-corner',
    isPlaceholder: true
  },
  {
    id: 'notice-admission-cancellation-format',
    refNo: 'BC/ADM/2026/05 [Placeholder Ref]',
    title: 'Admission Cancellation Format & Fee Refund Guidelines',
    category: 'Admissions',
    date: '2026-06-22',
    summary:
      'Standard format and document requirements for students seeking cancellation of admission and fee refund as per UGC/State norms.',
    body: [
      'Students wishing to cancel their admission must submit the official Admission Cancellation Application in the prescribed format together with the original admission receipt and identity proof.',
      'Refund processing strictly follows Higher Education Department, Govt. of West Bengal and University of Gour Banga guidelines.'
    ],
    isFlash: false,
    targetActionLabel: 'Open Cancellation Info',
    targetPageId: 'admissions',
    isPlaceholder: true
  },
  {
    id: 'notice-semester-exam-schedule',
    refNo: 'BC/EXAM/2026/06 [Placeholder Ref]',
    title: 'University of Gour Banga Semester Examination Form Fill-up Notice',
    category: 'Examinations',
    date: '2026-05-11',
    summary:
      'Schedule and attendance eligibility checklist for upcoming UG/PG end-semester University examinations.',
    body: [
      'Regular and casual candidates appearing for upcoming University of Gour Banga semester examinations are requested to complete online examination form verification within the notified window.',
      'Departmental attendance clearance and library no-dues must be completed prior to admit card endorsement.'
    ],
    isFlash: true,
    targetActionLabel: 'View Exam Desk',
    targetPageId: 'student-corner',
    isPlaceholder: true
  },
  {
    id: 'notice-scholarship-portal-update',
    refNo: 'BC/SCHOL/2026/07 [Placeholder Ref]',
    title: 'SVMCM, OASIS & Kanyashree Scholarship Verification Schedule',
    category: 'Scholarships',
    date: '2026-05-04',
    summary:
      'Institutional verification timeline for Swami Vivekananda Merit-cum-Means (SVMCM), OASIS, Aikyashree, and Kanyashree scholarship applicants.',
    body: [
      'Applicants who have submitted online scholarship applications on Government of West Bengal portals must submit printed acknowledgements and supporting bank/income documents at the Scholarship Counter for institutional verification.',
      'Verified lists are forwarded weekly to the respective state nodal offices.'
    ],
    isFlash: false,
    targetActionLabel: 'View Scholarships',
    targetPageId: 'student-corner',
    isPlaceholder: true
  },
  {
    id: 'notice-ug-results-circular',
    refNo: 'BC/RES/2026/08 [Placeholder Ref]',
    title: 'Result Review & Scrutiny Notification (UG Semester Examinations)',
    category: 'Results',
    date: '2026-04-21',
    summary:
      'Information regarding University of Gour Banga post-publication review (PPR) and scrutiny (PPS) procedures.',
    body: [
      'Students seeking Post-Publication Review (PPR) or Scrutiny (PPS) following declaration of University semester results may apply within the stipulated University deadline.',
      'Official University result links and marksheet distribution dates are announced through the College Notice Board.'
    ],
    isFlash: false,
    targetActionLabel: 'Check Results Info',
    targetPageId: 'student-corner',
    isPlaceholder: true
  }
];

export const COLLEGE_DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'dept-bengali',
    name: 'Bengali',
    faculty: 'Arts & Humanities',
    levels: ['UG', 'PG'],
    overview: 'Undergraduate and Postgraduate study of Bengali literature, linguistics, and regional heritage.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG & PG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-english',
    name: 'English',
    faculty: 'Arts & Humanities',
    levels: ['UG', 'PG'],
    overview: 'Literary studies, critical theory, communication skills, and postcolonial literature.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG & PG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-history',
    name: 'History',
    faculty: 'Arts & Humanities',
    levels: ['UG', 'PG'],
    overview: 'Ancient, medieval, modern Indian, and world historical studies with regional archival focus.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG & PG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-political-science',
    name: 'Political Science',
    faculty: 'Arts & Humanities',
    levels: ['UG'],
    overview: 'Constitutional governance, political theory, public administration, and international relations.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-philosophy',
    name: 'Philosophy',
    faculty: 'Arts & Humanities',
    levels: ['UG'],
    overview: 'Indian and Western philosophical traditions, logic, ethics, and epistemology.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-economics',
    name: 'Economics',
    faculty: 'Arts & Humanities',
    levels: ['UG'],
    overview: 'Microeconomics, macroeconomics, development economics, and quantitative methods.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-physics',
    name: 'Physics',
    faculty: 'Science',
    levels: ['UG', 'PG'],
    overview: 'Classical mechanics, quantum physics, electronics, optics, and experimental laboratory training.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG & PG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-chemistry',
    name: 'Chemistry',
    faculty: 'Science',
    levels: ['UG'],
    overview: 'Organic, inorganic, physical, and analytical chemistry with modern laboratory instruction.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-mathematics',
    name: 'Mathematics',
    faculty: 'Science',
    levels: ['UG', 'PG'],
    overview: 'Pure and applied mathematics, real & complex analysis, algebra, and differential equations.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG & PG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-botany',
    name: 'Botany',
    faculty: 'Science',
    levels: ['UG'],
    overview: 'Plant taxonomy, physiology, microbiology, genetics, and regional biodiversity studies.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-zoology',
    name: 'Zoology',
    faculty: 'Science',
    levels: ['UG'],
    overview: 'Animal physiology, ecology, evolutionary biology, and cellular biology laboratories.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG Intake as per University of Gour Banga norms'
  },
  {
    id: 'dept-commerce',
    name: 'Commerce (Accountancy & Finance)',
    faculty: 'Commerce',
    levels: ['UG', 'PG'],
    overview: 'Financial accounting, corporate law, taxation, auditing, and business management.',
    hodPlaceholder: 'Head of Department (To be updated)',
    intakeNote: 'UG & PG Intake as per University of Gour Banga norms'
  }
];

export const SEARCHABLE_PAGES: SearchablePageEntry[] = [
  { id: 'about', title: 'About Us — History, Vision & Principal\'s Message', subtitle: 'Established 1948 · Affiliated to University of Gour Banga', keywords: ['history', '1948', 'vision', 'mission', 'principal'] },
  { id: 'administration', title: 'College Administration & Governing Body', subtitle: 'Institutional governance, office directory, and committees', keywords: ['governing body', 'administration', 'office', 'staff'] },
  { id: 'academics', title: 'Academic Information & Departments', subtitle: 'UG & PG Courses, Faculty Directory, Academic Calendar', keywords: ['courses', 'ug', 'pg', 'faculty', 'calendar', 'syllabus', 'departments'] },
  { id: 'admissions', title: 'Admissions 2026 — Centralised UG, PG & Merit Lists', subtitle: 'Online admission guidelines, ABC ID, cancellation format', keywords: ['centralised admission', 'pg admission', 'merit list', 'cancellation', 'abc id'] },
  { id: 'research', title: 'Research & Academic Publications', subtitle: 'Departmental research initiatives, seminars, and academic cell', keywords: ['research', 'publications', 'journal', 'seminar'] },
  { id: 'activities', title: 'Campus Activities & Photo Gallery', subtitle: 'Cultural programs, seminars, sports, and annual functions', keywords: ['gallery', 'cultural', 'annual', 'events', 'photos'] },
  { id: 'student-corner', title: 'Student Corner & Support Services', subtitle: 'Notices, Results, Scholarships, Provisional Certificate, ABC ID', keywords: ['student', 'results', 'scholarship', 'provisional certificate', 'abc id'] },
  { id: 'naac', title: 'NAAC SSR & Accreditation', subtitle: 'Self-Study Report and quality benchmarks', keywords: ['naac', 'ssr', 'accreditation'] },
  { id: 'iqac', title: 'IQAC — Internal Quality Assurance Cell', subtitle: 'AQAR reports, quality initiatives, and academic audits', keywords: ['iqac', 'aqar', 'quality'] },
  { id: 'nirf', title: 'NIRF — National Institutional Ranking Framework', subtitle: 'Institutional data submissions and ranking disclosures', keywords: ['nirf', 'ranking'] },
  { id: 'library', title: 'Central Library', subtitle: 'Reading room hours, lending services, and digital e-resources', keywords: ['library', 'books', 'n-list', 'inflibnet'] },
  { id: 'nss-ncc', title: 'NSS & NCC Units', subtitle: 'National Service Scheme & National Cadet Corps activities', keywords: ['nss', 'ncc', 'community', 'cadets'] },
  { id: 'alumni', title: 'Alumni Association', subtitle: 'Graduate network, alumni registration, and heritage', keywords: ['alumni', 'former students'] },
  { id: 'student-login', title: 'Student Login Portal', subtitle: 'Institutional ERP & student services sign-in', keywords: ['student login', 'portal', 'sign in'] },
  { id: 'employee-login', title: 'Employee Login Portal', subtitle: 'Faculty and staff administrative sign-in', keywords: ['employee login', 'faculty login', 'staff'] },
  { id: 'feedback', title: 'Feedback & Institutional Suggestions', subtitle: 'Submit academic or campus feedback', keywords: ['feedback', 'suggestion'] },
  { id: 'grievance', title: 'Grievance Redressal Cell', subtitle: 'Official student and stakeholder grievance submission', keywords: ['grievance', 'redressal', 'complaint'] },
  { id: 'contact', title: 'Contact Balurghat College', subtitle: 'Phone: 03522-55251 · Campus address & map', keywords: ['contact', 'phone', '03522-55251', 'email', 'map', 'address'] }
];
