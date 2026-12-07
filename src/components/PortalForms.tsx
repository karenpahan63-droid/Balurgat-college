import React, { useState, useEffect } from 'react';
import {
  Lock,
  GraduationCap,
  UserCheck,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  ShieldAlert,
  ArrowLeft,
  Info
} from 'lucide-react';
import { validateFeedbackInput, validateLoginInput } from '../utils/collegeLogic';
import type { AuthIntegrationResponse, FeedbackSubmission, PageId } from '../types/college';

interface LoginPortalProps {
  portal: 'student' | 'employee';
  onNavigate: (pageId: PageId) => void;
}

export const LoginPortalView: React.FC<LoginPortalProps> = ({ portal, onNavigate }) => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverResponse, setServerResponse] = useState<AuthIntegrationResponse | null>(null);
  const [authModeStatus, setAuthModeStatus] = useState<{ configured: boolean } | null>(null);

  useEffect(() => {
    setUserId('');
    setPassword('');
    setFieldErrors({});
    setServerResponse(null);
    fetch('/api/auth/status')
      .then((res) => res.json())
      .then((data) => setAuthModeStatus(data))
      .catch(() => setAuthModeStatus({ configured: false }));
  }, [portal]);

  const isStudent = portal === 'student';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateLoginInput({ userId, password }, portal);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    setServerResponse(null);

    try {
      const response = await fetch(`/api/auth/${portal}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, password })
      });
      const data = (await response.json()) as AuthIntegrationResponse;
      setServerResponse(data);
    } catch {
      setServerResponse({
        authenticated: false,
        configured: false,
        portal,
        message: 'Unable to reach authentication server. Please verify the college backend is running.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-10 sm:py-14 bg-[#EAF4FC]/50 min-h-[70vh]">
      <div className="max-w-xl mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164A91] hover:text-[#078DBD] mb-5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-college-gradient text-white px-6 py-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#EAF4FC]">
                Balurghat College Institutional Portal
              </p>
              <h1 className="font-serif text-2xl font-bold mt-1">
                {isStudent ? 'Student Login Portal' : 'Employee Login Portal'}
              </h1>
            </div>
            <div className="w-12 h-12 rounded-lg bg-white/15 flex items-center justify-center">
              {isStudent ? (
                <GraduationCap className="w-6 h-6 text-white" aria-hidden="true" />
              ) : (
                <UserCheck className="w-6 h-6 text-white" aria-hidden="true" />
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-5 p-3.5 rounded-lg bg-[#EAF4FC] border border-[#078DBD]/25 flex items-start gap-2.5 text-xs text-[#102F70]">
              <Info className="w-4 h-4 text-[#078DBD] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold">
                  Backend Endpoint Ready ({`/api/auth/${portal}/login`})
                </p>
                <p className="text-slate-700 mt-0.5">
                  {authModeStatus?.configured
                    ? 'Connected to institutional SSO gateway.'
                    : 'Awaiting live College ERP / University SSO configuration. Credentials are verified strictly on the server without client-side simulation.'}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="portal-user-id"
                  className="block text-xs font-semibold text-[#102F70] mb-1.5"
                >
                  {isStudent
                    ? 'Student ID / University Registration Number'
                    : 'Employee ID / Institutional Email'}
                </label>
                <input
                  id="portal-user-id"
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder={isStudent ? 'e.g. UGB/BC/2026/...' : 'e.g. EMP-BC-...'}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#078DBD] focus:border-[#078DBD]"
                />
                {fieldErrors.userId && (
                  <p className="text-xs text-red-700 mt-1">{fieldErrors.userId}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="portal-password"
                  className="block text-xs font-semibold text-[#102F70] mb-1.5"
                >
                  Portal Password
                </label>
                <input
                  id="portal-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#078DBD] focus:border-[#078DBD]"
                />
                {fieldErrors.password && (
                  <p className="text-xs text-red-700 mt-1">{fieldErrors.password}</p>
                )}
              </div>

              {serverResponse && (
                <div
                  role="alert"
                  className="p-4 rounded-lg border bg-amber-50 border-amber-300 text-amber-950 text-xs space-y-1"
                >
                  <div className="flex items-center gap-2 font-bold">
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Authentication Server Response</span>
                  </div>
                  <p>{serverResponse.message}</p>
                  {serverResponse.integrationHint && (
                    <p className="text-amber-900/90 font-mono text-[11px] pt-1">
                      {serverResponse.integrationHint}
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-college-gradient hover:brightness-110 disabled:opacity-60 text-white font-semibold text-sm py-3 px-4 rounded-md shadow-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>
                  {submitting
                    ? 'Verifying with Server...'
                    : isStudent
                      ? 'Sign In to Student Portal'
                      : 'Sign In to Employee Portal'}
                </span>
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigate(isStudent ? 'employee-login' : 'student-login')}
                className="font-semibold text-[#164A91] hover:text-[#078DBD] cursor-pointer"
              >
                Switch to {isStudent ? 'Employee Login' : 'Student Login'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-slate-600 hover:text-[#102F70] cursor-pointer"
              >
                Need IT Helpdesk? Contact Office
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface FeedbackPortalProps {
  mode: 'feedback' | 'grievance';
  onNavigate: (pageId: PageId) => void;
}

export const FeedbackPortalView: React.FC<FeedbackPortalProps> = ({ mode, onNavigate }) => {
  const [form, setForm] = useState<FeedbackSubmission>({
    name: '',
    email: '',
    phone: '',
    role: 'Student',
    category: mode === 'grievance' ? 'Grievance Redressal' : 'General Feedback',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionReceipt, setSubmissionReceipt] = useState<{
    referenceId: string;
    message: string;
    createdAt: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [totalRecorded, setTotalRecorded] = useState<number>(0);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      category: mode === 'grievance' ? 'Grievance Redressal' : 'General Feedback'
    }));
    setSubmissionReceipt(null);
    setServerError(null);
    fetch('/api/feedback')
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.total === 'number') setTotalRecorded(data.total);
      })
      .catch(() => {});
  }, [mode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateFeedbackInput(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message || 'Could not submit form.');
        return;
      }

      setSubmissionReceipt({
        referenceId: data.referenceId,
        message: data.message,
        createdAt: data.createdAt
      });
      setTotalRecorded((prev) => prev + 1);
      setForm({
        name: '',
        email: '',
        phone: '',
        role: 'Student',
        category: mode === 'grievance' ? 'Grievance Redressal' : 'General Feedback',
        subject: '',
        message: ''
      });
    } catch {
      setServerError('Network error while connecting to Balurghat College server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-10 sm:py-14 bg-[#EAF4FC]/50 min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164A91] hover:text-[#078DBD] mb-5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-college-gradient text-white px-6 sm:px-8 py-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#EAF4FC]">
                Stakeholder Helpdesk · Balurghat College
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                {mode === 'grievance'
                  ? 'Grievance Redressal Cell'
                  : 'Institutional Feedback Portal'}
              </h1>
            </div>
            <div className="w-12 h-12 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
              {mode === 'grievance' ? (
                <ShieldAlert className="w-6 h-6 text-white" aria-hidden="true" />
              ) : (
                <MessageSquare className="w-6 h-6 text-white" aria-hidden="true" />
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-slate-200 text-xs text-slate-600">
              <span>
                Submissions are validated and persisted to the college helpdesk registry.
              </span>
              <span className="font-mono font-semibold text-[#102F70] tabular-nums">
                Recorded Entries: {totalRecorded}
              </span>
            </div>

            {submissionReceipt && (
              <div
                role="status"
                className="mb-6 p-4 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-950"
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                  <span>Submission Recorded Successfully</span>
                </div>
                <p className="text-xs mt-1">{submissionReceipt.message}</p>
                <p className="text-xs font-mono font-semibold mt-2 text-emerald-900">
                  Reference ID: {submissionReceipt.referenceId}
                </p>
              </div>
            )}

            {serverError && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-lg bg-red-50 border border-red-300 text-red-900 text-xs"
              >
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fb-name" className="block text-xs font-semibold text-[#102F70] mb-1.5">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#078DBD]"
                  />
                  {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="fb-email" className="block text-xs font-semibold text-[#102F70] mb-1.5">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fb-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#078DBD]"
                  />
                  {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="fb-phone" className="block text-xs font-semibold text-[#102F70] mb-1.5">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="fb-phone"
                    type="tel"
                    value={form.phone || ''}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#078DBD]"
                  />
                </div>

                <div>
                  <label htmlFor="fb-role" className="block text-xs font-semibold text-[#102F70] mb-1.5">
                    Stakeholder Role
                  </label>
                  <select
                    id="fb-role"
                    value={form.role}
                    onChange={(e) =>
                      setForm({ ...form, role: e.target.value as FeedbackSubmission['role'] })
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#078DBD]"
                  >
                    <option value="Student">Student</option>
                    <option value="Parent / Guardian">Parent / Guardian</option>
                    <option value="Faculty / Staff">Faculty / Staff</option>
                    <option value="Alumni">Alumni</option>
                    <option value="Visitor">Visitor</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="fb-category" className="block text-xs font-semibold text-[#102F70] mb-1.5">
                    Submission Category
                  </label>
                  <select
                    id="fb-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as FeedbackSubmission['category']
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#078DBD]"
                  >
                    <option value="General Feedback">General Feedback</option>
                    <option value="Grievance Redressal">Grievance Redressal</option>
                    <option value="Academic Inquiry">Academic Inquiry</option>
                    <option value="Admission Helpdesk">Admission Helpdesk</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="fb-subject" className="block text-xs font-semibold text-[#102F70] mb-1.5">
                  Subject <span className="text-red-600">*</span>
                </label>
                <input
                  id="fb-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Brief summary of your feedback or grievance"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#078DBD]"
                />
                {errors.subject && <p className="text-xs text-red-700 mt-1">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="fb-message" className="block text-xs font-semibold text-[#102F70] mb-1.5">
                  Details / Description <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="fb-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Provide clear details so the concerned college cell can review and respond..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#078DBD]"
                />
                {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message}</p>}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Direct helpline: {COLLEGE_IDENTITY_PHONE}
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-college-gradient hover:brightness-110 disabled:opacity-60 text-white font-semibold text-sm px-6 py-3 rounded-md shadow-sm transition-all cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Submit to College Helpdesk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const COLLEGE_IDENTITY_PHONE = '03522-55251';
