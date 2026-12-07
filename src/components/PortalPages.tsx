import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Search,
  Phone,
  Mail,
  MapPin,
  Clock,
  BookOpen,
  UserCircle2,
  FileText,
  ExternalLink
} from 'lucide-react';
import {
  ACADEMIC_CALENDAR_HIGHLIGHTS,
  COLLEGE_IDENTITY,
  GALLERY_PHOTOS,
  type GalleryPhoto
} from '../data/collegeData';
import { COLLEGE_DEPARTMENTS } from '../data/serverNotices';
import { filterNotices } from '../utils/collegeLogic';
import type { NoticeCategory, NoticeItem, PageId, PortalSearchResult } from '../types/college';

interface PortalPagesProps {
  pageId: PageId;
  notices: NoticeItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (pageId: PageId, sectionAnchor?: string) => void;
  onOpenNotice: (noticeId: string) => void;
  onOpenGalleryPhoto: (photo: GalleryPhoto) => void;
}

const PageShell: React.FC<{
  eyebrow: string;
  title: string;
  subtitle: string;
  onBack: () => void;
  children: React.ReactNode;
}> = ({ eyebrow, title, subtitle, onBack, children }) => (
  <div className="bg-white min-h-[70vh]">
    <div className="bg-college-gradient text-white py-10 sm:py-12 border-b border-[#102F70]/30">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EAF4FC] hover:text-white mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#7CD6FA]">{eyebrow}</p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-1">{title}</h1>
        <p className="text-sm sm:text-base text-white/90 mt-2 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </div>
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 sm:py-12">{children}</div>
  </div>
);

export const PortalPages: React.FC<PortalPagesProps> = ({
  pageId,
  notices,
  searchQuery,
  onSearchChange,
  onNavigate,
  onOpenNotice,
  onOpenGalleryPhoto
}) => {
  const [noticeCategory, setNoticeCategory] = useState<NoticeCategory>('All');
  const [noticeSearch, setNoticeSearch] = useState('');
  const [searchResults, setSearchResults] = useState<PortalSearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [deptStream, setDeptStream] = useState<'All' | 'Arts & Humanities' | 'Science' | 'Commerce'>('All');

  useEffect(() => {
    if (pageId !== 'search') return;
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults([]);
      return;
    }
    setSearching(true);
    fetch(`/api/search?q=${encodeURIComponent(q)}`)
      .then((res) => res.json())
      .then((data) => {
        setSearchResults(Array.isArray(data.results) ? data.results : []);
      })
      .catch(() => setSearchResults([]))
      .finally(() => setSearching(false));
  }, [pageId, searchQuery]);

  if (pageId === 'notices') {
    const list = filterNotices(notices, noticeCategory, noticeSearch);
    return (
      <PageShell
        eyebrow="Official Communications"
        title="Notices & Announcements Archive"
        subtitle="Filter and review official admission notifications, examination circulars, scholarship schedules, and student notices."
        onBack={() => onNavigate('home')}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Admissions', 'Examinations', 'Results', 'Scholarships', 'Circulars'] as NoticeCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNoticeCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md cursor-pointer ${
                    noticeCategory === cat
                      ? 'bg-college-gradient-deep text-white'
                      : 'bg-[#EAF4FC] text-[#102F70] hover:bg-[#d7ecfa]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
          <div className="relative w-full md:w-72">
            <label htmlFor="archive-notice-filter" className="sr-only">
              Filter notices
            </label>
            <input
              id="archive-notice-filter"
              type="search"
              value={noticeSearch}
              onChange={(e) => setNoticeSearch(e.target.value)}
              placeholder="Filter by keyword or ref. no..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#078DBD]"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" aria-hidden="true" />
          </div>
        </div>

        <div className="divide-y divide-slate-200 mt-2">
          {list.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-600">
              No notices matched your selected category or keyword.
            </p>
          ) : (
            list.map((notice) => (
              <div
                key={notice.id}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#078DBD]">{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{notice.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{notice.refNo}</span>
                  </div>
                  <h2 className="text-base font-bold text-[#102F70] mt-1">{notice.title}</h2>
                  <p className="text-sm text-slate-600 mt-1">{notice.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenNotice(notice.id)}
                  className="shrink-0 bg-college-gradient-deep hover:brightness-110 text-white text-xs font-semibold px-4 py-2.5 rounded-md cursor-pointer"
                >
                  Read Notice
                </button>
              </div>
            ))
          )}
        </div>
      </PageShell>
    );
  }

  if (pageId === 'search') {
    return (
      <PageShell
        eyebrow="Global Website Search"
        title="Search Results"
        subtitle={`Showing results across official notices, departments, admissions, and campus pages${searchQuery ? ` for "${searchQuery}"` : ''}.`}
        onBack={() => onNavigate('home')}
      >
        <div className="mb-8 max-w-xl">
          <label htmlFor="page-search-input" className="block text-xs font-semibold text-[#102F70] mb-1.5">
            Search Query
          </label>
          <div className="flex gap-2">
            <input
              id="page-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search departments, notices, ABC ID, NAAC, admissions..."
              className="flex-1 px-4 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#078DBD]"
            />
          </div>
        </div>

        {searching ? (
          <p className="text-sm text-slate-600">Searching college records...</p>
        ) : searchResults.length === 0 ? (
          <div className="bg-[#EAF4FC] border border-[#078DBD]/25 rounded-lg p-6 text-sm text-[#102F70]">
            {searchQuery.trim()
              ? `No matching results found for "${searchQuery}". Try searching for "Admission", "Physics", "ABC ID", "Library", or "NIRF".`
              : 'Enter a keyword above to search notices, academic departments, and college pages.'}
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
            {searchResults.map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => {
                  if (res.noticeId) {
                    onOpenNotice(res.noticeId);
                  } else {
                    onNavigate(res.pageId);
                  }
                }}
                className="w-full text-left px-5 py-4 hover:bg-[#EAF4FC] transition-colors flex items-center justify-between gap-4 cursor-pointer"
              >
                <div>
                  <span className="text-xs font-semibold text-[#078DBD]">{res.type}</span>
                  <h2 className="text-base font-bold text-[#102F70] mt-0.5">{res.title}</h2>
                  <p className="text-xs text-slate-600 mt-0.5">{res.subtitle}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#164A91] shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </PageShell>
    );
  }

  if (pageId === 'about') {
    return (
      <PageShell
        eyebrow="Established in 1948"
        title="About Balurghat College"
        subtitle="Affiliated to University of Gour Banga · Serving Dakshin Dinajpur and North Bengal for over seven decades."
        onBack={() => onNavigate('home')}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <section id="history">
              <h2 className="font-serif text-2xl font-bold text-[#102F70] pb-2 border-b border-slate-200">
                History & Institutional Heritage
              </h2>
              <p className="mt-4 text-[15px] text-slate-700 leading-relaxed">
                Balurghat College was established in 1948 to address the higher education needs of
                Balurghat and the wider Dakshin Dinajpur district following Independence. Over more
                than seventy-five years, the college has expanded into a premier degree and
                postgraduate institution offering honours and general studies across Humanities,
                Sciences, and Commerce.
              </p>
            </section>

            <section id="vision">
              <h2 className="font-serif text-2xl font-bold text-[#102F70] pb-2 border-b border-slate-200">
                Vision & Mission
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#EAF4FC] border border-[#078DBD]/25 rounded-lg p-5">
                  <h3 className="font-bold text-[#102F70]">Institutional Vision</h3>
                  <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                    To cultivate critical thought, scientific inquiry, and social responsibility in
                    an inclusive and disciplined academic environment.
                  </p>
                </div>
                <div className="bg-[#EAF4FC] border border-[#078DBD]/25 rounded-lg p-5">
                  <h3 className="font-bold text-[#102F70]">Institutional Mission</h3>
                  <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                    To empower first-generation and rural/urban learners equally with quality
                    instruction under University of Gour Banga standards and holistic co-curricular
                    engagement.
                  </p>
                </div>
              </div>
            </section>

            <section id="principal">
              <h2 className="font-serif text-2xl font-bold text-[#102F70] pb-2 border-b border-slate-200">
                Principal&apos;s Message
              </h2>
              <div className="mt-4 bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row gap-6">
                <div className="w-32 h-36 rounded-lg bg-[#EAF4FC] border border-[#078DBD]/30 flex flex-col items-center justify-center text-center p-3 shrink-0">
                  <UserCircle2 className="w-12 h-12 text-[#164A91]" aria-hidden="true" />
                  <span className="text-[11px] font-medium text-[#102F70] mt-1">
                    Editable Official Portrait Placeholder
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#102F70]">
                    {COLLEGE_IDENTITY.principalNamePlaceholder}
                  </h3>
                  <p className="text-xs font-semibold text-[#078DBD] mt-0.5">
                    {COLLEGE_IDENTITY.principalDesignation}
                  </p>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    Dear Students, Faculty, Parents, and Alumni — Balurghat College remains deeply
                    committed to academic discipline, student welfare, and transparent institutional
                    governance. Our faculties work continuously to align teaching with the NEP 2020
                    curriculum, expand library and digital resources, and nurture student participation
                    in research, NSS, NCC, and cultural enrichment.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside id="affiliation" className="lg:col-span-4 space-y-5">
            <div className="bg-[#EAF4FC] border border-[#078DBD]/25 rounded-xl p-6">
              <h3 className="font-serif text-lg font-bold text-[#102F70]">Quick Institutional Facts</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">College Name</dt>
                  <dd className="font-semibold text-[#102F70]">{COLLEGE_IDENTITY.name}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Established</dt>
                  <dd className="font-semibold text-[#102F70]">1948</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Affiliating University</dt>
                  <dd className="font-semibold text-[#102F70]">University of Gour Banga</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Location</dt>
                  <dd className="font-semibold text-[#102F70]">{COLLEGE_IDENTITY.location}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Office Telephone</dt>
                  <dd className="font-mono font-semibold text-[#078DBD]">{COLLEGE_IDENTITY.phone}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </PageShell>
    );
  }

  if (pageId === 'academics') {
    const filteredDepts =
      deptStream === 'All'
        ? COLLEGE_DEPARTMENTS
        : COLLEGE_DEPARTMENTS.filter((d) => d.faculty === deptStream);

    return (
      <PageShell
        eyebrow="Academic Information"
        title="Departments, Programmes & Calendar"
        subtitle="Undergraduate (NEP 2020) and Postgraduate academic offerings affiliated to University of Gour Banga."
        onBack={() => onNavigate('home')}
      >
        <div id="departments" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-bold text-[#102F70]">Academic Departments</h2>
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Arts & Humanities', 'Science', 'Commerce'] as const).map((stream) => (
                <button
                  key={stream}
                  type="button"
                  onClick={() => setDeptStream(stream)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    deptStream === stream
                      ? 'bg-college-gradient-deep text-white'
                      : 'bg-[#EAF4FC] text-[#102F70]'
                  }`}
                >
                  {stream}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDepts.map((dept) => (
              <div key={dept.id} className="border border-slate-200 rounded-lg p-5 bg-white">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#078DBD]">{dept.faculty}</span>
                  <span className="font-mono font-semibold text-[#164A91]">
                    {dept.levels.join(' / ')}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#102F70] mt-1">
                  Department of {dept.name}
                </h3>
                <p className="text-sm text-slate-600 mt-2">{dept.overview}</p>
                <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
                  {dept.hodPlaceholder} · {dept.intakeNote}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div id="calendar" className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-[#102F70] mb-4">
            Academic Calendar Outline
          </h2>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-college-gradient-deep text-white">
                <tr>
                  <th className="px-5 py-3 font-semibold">Academic Event / Term</th>
                  <th className="px-5 py-3 font-semibold">Scheduled Window</th>
                  <th className="px-5 py-3 font-semibold">Applicable Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ACADEMIC_CALENDAR_HIGHLIGHTS.map((row) => (
                  <tr key={row.term} className="hover:bg-[#EAF4FC]/50">
                    <td className="px-5 py-3.5 font-semibold text-[#102F70]">{row.term}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-700 tabular-nums">
                      {row.window}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageShell>
    );
  }

  if (pageId === 'admissions') {
    const admissionNotices = notices.filter((n) => n.category === 'Admissions');
    return (
      <PageShell
        eyebrow="Admissions 2026–27"
        title="Undergraduate & Postgraduate Admissions"
        subtitle="Official admission information, guidelines, merit list procedures, and cancellation format for Balurghat College."
        onBack={() => onNavigate('home')}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div id="ug-admission" className="border border-slate-200 rounded-xl p-6 bg-white">
              <h2 className="font-serif text-xl font-bold text-[#102F70]">
                Centralised Undergraduate Admission 2026
              </h2>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                Admissions to 4-Year Honours / Honours with Research and 3-Year Multidisciplinary
                Undergraduate programmes (B.A., B.Sc., B.Com.) are conducted through the Government
                of West Bengal Centralised Admission Portal as per University of Gour Banga eligibility
                norms.
              </p>
              <button
                type="button"
                onClick={() => onOpenNotice('notice-centralised-admission-2026')}
                className="mt-4 bg-college-gradient-deep text-white text-xs font-semibold px-4 py-2 rounded-md cursor-pointer"
              >
                Read UG Admission Notice
              </button>
            </div>

            <div id="pg-admission" className="border border-slate-200 rounded-xl p-6 bg-white">
              <h2 className="font-serif text-xl font-bold text-[#102F70]">
                Postgraduate Admission 2026 (M.A. / M.Sc. / M.Com.)
              </h2>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                Postgraduate admissions are governed by University of Gour Banga guidelines. Merit
                lists, reservation rosters, and physical document verification dates will be published
                here upon notification.
              </p>
              <button
                type="button"
                onClick={() => onOpenNotice('notice-pg-admission-2026')}
                className="mt-4 bg-college-gradient-deep text-white text-xs font-semibold px-4 py-2 rounded-md cursor-pointer"
              >
                Read PG Admission Notice
              </button>
            </div>

            <div id="cancellation" className="border border-slate-200 rounded-xl p-6 bg-[#EAF4FC]/60">
              <h2 className="font-serif text-xl font-bold text-[#102F70]">
                Admission Cancellation Format & Merit List Guidelines
              </h2>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                Applicants wishing to withdraw admission must apply using the official Admission
                Cancellation Format accompanied by original payment receipts and identity documents.
              </p>
              <button
                type="button"
                onClick={() => onOpenNotice('notice-admission-cancellation-format')}
                className="mt-4 border border-[#164A91] text-[#102F70] hover:bg-white text-xs font-semibold px-4 py-2 rounded-md cursor-pointer"
              >
                View Cancellation Format Notice
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#EAF4FC] border border-[#078DBD]/25 rounded-xl p-6">
              <h3 className="font-serif text-lg font-bold text-[#102F70] mb-4">
                Active Admission Circulars
              </h3>
              <div className="space-y-3">
                {admissionNotices.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => onOpenNotice(n.id)}
                    className="w-full text-left bg-white p-4 rounded-lg border border-slate-200 hover:border-[#078DBD] transition-colors cursor-pointer"
                  >
                    <p className="text-[11px] font-mono text-slate-500">
                      {n.date} · {n.refNo}
                    </p>
                    <h4 className="text-sm font-bold text-[#102F70] mt-1">{n.title}</h4>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageShell>
    );
  }

  if (pageId === 'activities') {
    return (
      <PageShell
        eyebrow="Campus Life"
        title="Activities, Events & Photo Gallery"
        subtitle="Cultural programs, departmental seminars, annual functions, and campus life at Balurghat College."
        onBack={() => onNavigate('home')}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onOpenGalleryPhoto(photo)}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden text-left hover:border-[#078DBD] transition-all cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EAF4FC]">
                <img
                  src={photo.image}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <span className="text-xs font-semibold text-[#078DBD]">
                  {photo.category} · {photo.year}
                </span>
                <h2 className="font-serif text-base font-bold text-[#102F70] mt-1">{photo.title}</h2>
                <p className="text-xs text-slate-600 mt-1">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </PageShell>
    );
  }

  if (pageId === 'contact') {
    return (
      <PageShell
        eyebrow="Get in Touch"
        title="Contact Balurghat College"
        subtitle="Official administrative office contact details, working hours, and campus location."
        onBack={() => onNavigate('home')}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#EAF4FC] border border-[#078DBD]/25 rounded-xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#078DBD] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-bold text-sm text-[#102F70]">Campus Address</h2>
                  <p className="text-sm text-slate-700 mt-0.5">{COLLEGE_IDENTITY.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#078DBD] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-bold text-sm text-[#102F70]">College Telephone</h2>
                  <p className="text-sm font-mono text-slate-700 mt-0.5">{COLLEGE_IDENTITY.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#078DBD] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-bold text-sm text-[#102F70]">Official Email</h2>
                  <p className="text-sm text-slate-700 mt-0.5">{COLLEGE_IDENTITY.emailPlaceholder}</p>
                  <p className="text-[11px] text-slate-500">{COLLEGE_IDENTITY.emailNote}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#078DBD] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-bold text-sm text-[#102F70]">Office Hours</h2>
                  <p className="text-sm text-slate-700 mt-0.5">
                    Monday – Saturday: 10:00 AM – 4:30 PM (Closed on Govt. Holidays)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('feedback')}
                className="bg-college-gradient-deep text-white text-xs font-semibold px-4 py-2.5 rounded-md cursor-pointer"
              >
                Submit Online Feedback
              </button>
              <button
                type="button"
                onClick={() => onNavigate('grievance')}
                className="border border-[#164A91] text-[#102F70] text-xs font-semibold px-4 py-2.5 rounded-md cursor-pointer"
              >
                Grievance Redressal Cell
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 border border-slate-200 rounded-xl overflow-hidden bg-[#EAF4FC] min-h-[340px]">
            <iframe
              title="Balurghat College Location Map"
              src="https://maps.google.com/maps?q=Balurghat%20College,%20Balurghat,%20West%20Bengal%20733101&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </PageShell>
    );
  }

  // Dedicated institutional information pages for remaining routes
  const PAGE_COPY: Record<
    string,
    { eyebrow: string; title: string; subtitle: string; sections: { heading: string; body: string }[] }
  > = {
    administration: {
      eyebrow: 'Institutional Governance',
      title: 'College Administration',
      subtitle: 'Governing Body, Administrative Office, and Statutory Committees of Balurghat College.',
      sections: [
        {
          heading: 'Governing Body & Executive Leadership',
          body: 'The Governing Body oversees institutional policy, financial oversight, and academic expansion in accordance with West Bengal Higher Education Department and University of Gour Banga statutes. Official member names and tenure records are maintained by the Office of the Principal.'
        },
        {
          heading: 'Administrative Office & Student Counter',
          body: 'Handles student admissions verification, University registration, scholarship endorsements, provisional certificates, and official record keeping. Contact: 03522-55251.'
        }
      ]
    },
    research: {
      eyebrow: 'Academic Inquiry',
      title: 'Research & Academic Initiatives',
      subtitle: 'Departmental research activities, faculty publications, and scholarly seminars.',
      sections: [
        {
          heading: 'Research & Seminar Cell',
          body: 'Supports faculty research projects, interdisciplinary seminars, and student project dissertations across Humanities, Science, and Commerce departments.'
        },
        {
          heading: 'Publication & Conference Archives',
          body: 'Verified institutional publication lists and seminar proceedings are updated periodically by the IQAC and Departmental Research Coordinators.'
        }
      ]
    },
    'student-corner': {
      eyebrow: 'Student Welfare & Services',
      title: 'Student Corner',
      subtitle: 'Central access to Results, Scholarships, ABC ID submission, Provisional Certificates, and Student Support.',
      sections: [
        {
          heading: 'Academic Bank of Credits (ABC ID) & Provisional Certificates',
          body: 'Students must register their 12-digit ABC ID under NEP 2020 norms. M.A./M.Sc. graduates of the 2019–24 batches may apply for Provisional Certificates at the College Office.'
        },
        {
          heading: 'Scholarships & Financial Assistance',
          body: 'Institutional verification is provided for Swami Vivekananda Merit-cum-Means (SVMCM), OASIS, Aikyashree, and Kanyashree schemes.'
        }
      ]
    },
    naac: {
      eyebrow: 'Quality & Accreditation',
      title: 'NAAC SSR & Accreditation',
      subtitle: 'National Assessment and Accreditation Council Self-Study Report and quality disclosures.',
      sections: [
        {
          heading: 'Self-Study Report (SSR) Repository',
          body: 'Official NAAC accreditation cycles, SSR documentation, and peer team reports are published here as maintained by the college IQAC.'
        }
      ]
    },
    iqac: {
      eyebrow: 'Quality Assurance',
      title: 'IQAC — Internal Quality Assurance Cell',
      subtitle: 'Continuous academic quality enhancement, AQAR submissions, and institutional best practices.',
      sections: [
        {
          heading: 'Mandate & AQAR Submissions',
          body: 'The IQAC coordinates academic audits, faculty development programmes, stakeholder feedback collection, and Annual Quality Assurance Reports (AQAR).'
        }
      ]
    },
    nirf: {
      eyebrow: 'Institutional Ranking',
      title: 'NIRF Disclosures',
      subtitle: 'National Institutional Ranking Framework annual submission data and institutional transparency.',
      sections: [
        {
          heading: 'NIRF Data & Verification',
          body: 'Official NIRF submission documents for Balurghat College are uploaded here for public stakeholder review once released by the NIRF Nodal Officer.'
        }
      ]
    },
    library: {
      eyebrow: 'Knowledge Resource Centre',
      title: 'Central Library',
      subtitle: 'Print holdings, reading rooms, and digital academic database access for students and faculty.',
      sections: [
        {
          heading: 'Collections & Digital Access',
          body: 'The Central Library provides textbook lending, reference archives, previous University question papers, and access to INFLIBNET N-LIST e-journals.'
        }
      ]
    },
    'nss-ncc': {
      eyebrow: 'Extension & Youth Service',
      title: 'NSS & NCC Units',
      subtitle: 'National Service Scheme (NSS) and National Cadet Corps (NCC) community outreach and training.',
      sections: [
        {
          heading: 'Community Outreach & Cadet Discipline',
          body: 'Balurghat College NSS units organize blood donation camps, literacy drives, and environmental awareness campaigns, while NCC cadets participate in parades and national camps.'
        }
      ]
    },
    alumni: {
      eyebrow: 'Graduates Network',
      title: 'Balurghat College Alumni Association',
      subtitle: 'Connecting graduates across batches since 1948 with campus mentorship and heritage.',
      sections: [
        {
          heading: 'Alumni Engagement',
          body: 'Former students contribute to institutional heritage, student mentoring, and annual alumni reunions. Registration details can be updated through the College Office.'
        }
      ]
    },
    privacy: {
      eyebrow: 'Legal & Governance',
      title: 'Privacy Policy',
      subtitle: 'Data handling practices for the Balurghat College official web portal.',
      sections: [
        {
          heading: 'Information Collection & Usage',
          body: 'Information submitted through the Feedback or Grievance Redressal forms is used solely for institutional review and stakeholder response by authorized Balurghat College officials.'
        }
      ]
    },
    terms: {
      eyebrow: 'Legal & Governance',
      title: 'Terms and Conditions',
      subtitle: 'Guidelines governing the use of official digital resources on this portal.',
      sections: [
        {
          heading: 'Institutional Notice Disclaimer',
          body: 'While every care is taken to ensure accuracy, official signed notices displayed on the College Notice Board and University of Gour Banga circulars remain authoritative in case of discrepancy.'
        }
      ]
    }
  };

  const pageContent = PAGE_COPY[pageId] ?? PAGE_COPY.about;

  return (
    <PageShell
      eyebrow={pageContent.eyebrow}
      title={pageContent.title}
      subtitle={pageContent.subtitle}
      onBack={() => onNavigate('home')}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          {pageContent.sections.map((sec) => (
            <section key={sec.heading} className="border border-slate-200 rounded-xl p-6 bg-white">
              <h2 className="font-serif text-xl font-bold text-[#102F70]">{sec.heading}</h2>
              <p className="text-sm text-slate-700 mt-2.5 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-[#EAF4FC] border border-[#078DBD]/25 rounded-xl p-6">
            <h3 className="font-serif text-lg font-bold text-[#102F70] mb-3">Related Links</h3>
            <div className="space-y-2 text-sm">
              <button
                type="button"
                onClick={() => onNavigate('notices')}
                className="w-full text-left flex items-center justify-between py-2 px-3 bg-white rounded border border-slate-200 hover:border-[#078DBD] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 font-medium text-[#102F70]">
                  <FileText className="w-4 h-4 text-[#078DBD]" aria-hidden="true" />
                  <span>Official Notices</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('academics')}
                className="w-full text-left flex items-center justify-between py-2 px-3 bg-white rounded border border-slate-200 hover:border-[#078DBD] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 font-medium text-[#102F70]">
                  <BookOpen className="w-4 h-4 text-[#078DBD]" aria-hidden="true" />
                  <span>Departments & Courses</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
              <a
                href="https://www.ugb.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between py-2 px-3 bg-white rounded border border-slate-200 hover:border-[#078DBD]"
              >
                <span className="font-medium text-[#102F70]">University of Gour Banga</span>
                <ExternalLink className="w-4 h-4 text-[#078DBD]" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
};
