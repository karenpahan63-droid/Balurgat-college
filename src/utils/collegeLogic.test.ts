import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterNotices,
  formatVisitorCount,
  searchCollegeContent,
  validateFeedbackInput,
  validateLoginInput
} from './collegeLogic';
import { COLLEGE_DEPARTMENTS, OFFICIAL_NOTICES, SEARCHABLE_PAGES } from '../data/serverNotices';

test('filterNotices filters by category and search query', () => {
  const admissions = filterNotices(OFFICIAL_NOTICES, 'Admissions', '');
  assert.ok(admissions.length >= 2);
  assert.ok(admissions.every((n) => n.category === 'Admissions'));

  const abc = filterNotices(OFFICIAL_NOTICES, 'All', 'ABC ID');
  assert.equal(abc.length, 1);
  assert.equal(abc[0].id, 'notice-abc-id-submission');
});

test('searchCollegeContent finds notices, departments, and pages', () => {
  const physicsResults = searchCollegeContent(
    'Physics',
    OFFICIAL_NOTICES,
    COLLEGE_DEPARTMENTS,
    SEARCHABLE_PAGES
  );
  assert.ok(physicsResults.some((r) => r.type === 'Department' && r.title.includes('Physics')));

  const nirfResults = searchCollegeContent(
    'NIRF',
    OFFICIAL_NOTICES,
    COLLEGE_DEPARTMENTS,
    SEARCHABLE_PAGES
  );
  assert.ok(nirfResults.some((r) => r.pageId === 'nirf'));

  assert.deepEqual(
    searchCollegeContent('   ', OFFICIAL_NOTICES, COLLEGE_DEPARTMENTS, SEARCHABLE_PAGES),
    []
  );
});

test('validateFeedbackInput rejects empty/invalid inputs and accepts valid submissions', () => {
  const invalid = validateFeedbackInput({
    name: '',
    email: 'not-an-email',
    role: 'Student',
    category: 'General Feedback',
    subject: 'Hi',
    message: 'Too short'
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateFeedbackInput({
    name: 'Ananya Roy',
    email: 'ananya@example.com',
    role: 'Student',
    category: 'Academic Inquiry',
    subject: 'Semester 3 Timetable Inquiry',
    message: 'Requesting clarification on the updated laboratory timetable for Botany.'
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateLoginInput validates student and employee login fields', () => {
  const badStudent = validateLoginInput({ userId: '', password: '' }, 'student');
  assert.equal(badStudent.valid, false);
  assert.ok(badStudent.errors.userId);
  assert.ok(badStudent.errors.password);

  const okEmployee = validateLoginInput({ userId: 'EMP1024', password: 'secret-password' }, 'employee');
  assert.equal(okEmployee.valid, true);
});

test('formatVisitorCount formats numeric totals with tabular zero-padding', () => {
  assert.equal(formatVisitorCount(42), '000042');
  assert.equal(formatVisitorCount(12845), '12,845');
});
