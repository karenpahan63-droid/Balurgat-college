export type PageId =
  | 'home'
  | 'about'
  | 'administration'
  | 'academics'
  | 'admissions'
  | 'research'
  | 'activities'
  | 'student-corner'
  | 'naac'
  | 'iqac'
  | 'nirf'
  | 'library'
  | 'nss-ncc'
  | 'alumni'
  | 'notices'
  | 'student-login'
  | 'employee-login'
  | 'feedback'
  | 'grievance'
  | 'contact'
  | 'search'
  | 'privacy'
  | 'terms';

export type NoticeCategory =
  | 'All'
  | 'Admissions'
  | 'Examinations'
  | 'Results'
  | 'Scholarships'
  | 'Circulars';

export interface NoticeItem {
  id: string;
  refNo: string;
  title: string;
  category: Exclude<NoticeCategory, 'All'>;
  date: string;
  summary: string;
  body: string[];
  isFlash?: boolean;
  targetActionLabel?: string;
  targetPageId?: PageId;
  isPlaceholder?: boolean;
}

export interface DepartmentItem {
  id: string;
  name: string;
  faculty: 'Arts & Humanities' | 'Science' | 'Commerce';
  levels: ('UG' | 'PG')[];
  overview: string;
  hodPlaceholder: string;
  intakeNote: string;
}

export interface PortalSearchResult {
  id: string;
  type: 'Notice' | 'Department' | 'Page' | 'Admission';
  title: string;
  subtitle: string;
  pageId: PageId;
  noticeId?: string;
}

export interface FeedbackSubmission {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  role: 'Student' | 'Parent / Guardian' | 'Faculty / Staff' | 'Alumni' | 'Visitor';
  category: 'General Feedback' | 'Grievance Redressal' | 'Academic Inquiry' | 'Admission Helpdesk';
  subject: string;
  message: string;
  createdAt?: string;
}

export interface LoginPayload {
  userId: string;
  password: string;
}

export interface AuthIntegrationResponse {
  authenticated: boolean;
  configured: boolean;
  portal: 'student' | 'employee';
  message: string;
  integrationHint?: string;
}
