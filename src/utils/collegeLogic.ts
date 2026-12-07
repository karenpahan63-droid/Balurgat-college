import type {
  DepartmentItem,
  FeedbackSubmission,
  LoginPayload,
  NoticeCategory,
  NoticeItem,
  PortalSearchResult
} from '../types/college';
import type { SearchablePageEntry } from '../data/serverNotices';

export function filterNotices(
  notices: NoticeItem[],
  category: NoticeCategory,
  query: string
): NoticeItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return notices.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery) ||
      item.refNo.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function searchCollegeContent(
  query: string,
  notices: NoticeItem[],
  departments: DepartmentItem[],
  pages: SearchablePageEntry[]
): PortalSearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: PortalSearchResult[] = [];

  for (const notice of notices) {
    if (
      notice.title.toLowerCase().includes(q) ||
      notice.summary.toLowerCase().includes(q) ||
      notice.category.toLowerCase().includes(q) ||
      notice.refNo.toLowerCase().includes(q)
    ) {
      results.push({
        id: `search-notice-${notice.id}`,
        type: notice.category === 'Admissions' ? 'Admission' : 'Notice',
        title: notice.title,
        subtitle: `${notice.category} · ${notice.date} · ${notice.refNo}`,
        pageId: 'notices',
        noticeId: notice.id
      });
    }
  }

  for (const dept of departments) {
    if (
      dept.name.toLowerCase().includes(q) ||
      dept.faculty.toLowerCase().includes(q) ||
      dept.overview.toLowerCase().includes(q)
    ) {
      results.push({
        id: `search-dept-${dept.id}`,
        type: 'Department',
        title: `Department of ${dept.name}`,
        subtitle: `${dept.faculty} · Programmes: ${dept.levels.join(' / ')}`,
        pageId: 'academics'
      });
    }
  }

  for (const page of pages) {
    const keywordMatch = page.keywords.some((kw) => kw.toLowerCase().includes(q));
    if (
      page.title.toLowerCase().includes(q) ||
      page.subtitle.toLowerCase().includes(q) ||
      keywordMatch
    ) {
      results.push({
        id: `search-page-${page.id}`,
        type: 'Page',
        title: page.title,
        subtitle: page.subtitle,
        pageId: page.id
      });
    }
  }

  return results;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateFeedbackInput(input: FeedbackSubmission): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.subject || input.subject.trim().length < 3) {
    errors.subject = 'Please enter a concise subject (at least 3 characters).';
  }
  if (!input.message || input.message.trim().length < 10) {
    errors.message = 'Please enter your feedback or grievance details (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function validateLoginInput(input: LoginPayload, portal: 'student' | 'employee'): ValidationResult {
  const errors: Record<string, string> = {};
  const idLabel = portal === 'student' ? 'Student ID / Registration Number' : 'Employee ID / Institutional Email';

  if (!input.userId || input.userId.trim().length < 3) {
    errors.userId = `Please enter a valid ${idLabel}.`;
  }
  if (!input.password || input.password.length < 4) {
    errors.password = 'Please enter your portal password (at least 4 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function formatVisitorCount(count: number): string {
  const safe = Number.isFinite(count) && count >= 0 ? Math.floor(count) : 0;
  return safe.toLocaleString('en-IN').padStart(6, '0');
}
