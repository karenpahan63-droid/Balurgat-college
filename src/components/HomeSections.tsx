import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronRight,
  FileText,
  GraduationCap,
  Landmark,
  Library,
  Award,
  Users,
  Compass,
  ExternalLink,
  Image as ImageIcon,
  UserCircle2,
  ClipboardList,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';
import {
  ACADEMIC_CALENDAR_HIGHLIGHTS,
  COLLEGE_IDENTITY,
  GALLERY_PHOTOS,
  IMPORTANT_LINKS,
  type GalleryPhoto
} from '../data/collegeData';
import { COLLEGE_DEPARTMENTS } from '../data/serverNotices';
import { filterNotices } from '../utils/collegeLogic';
import type { NoticeCategory, NoticeItem, PageId } from '../types/college';

interface HomeSectionsProps {
  notices: NoticeItem[];
  onNavigate: (pageId: PageId, sectionAnchor?: string) => void;
  onOpenNotice: (noticeId: string) => void;
  onOpenGalleryPhoto: (photo: GalleryPhoto) => void;
}

const NOTICE_CATEGORIES: NoticeCategory[] = [
  'All',
  'Admissions',
  'Examinations',
  'Results',
  'Scholarships',
  'Circulars'
];

const GALLERY_CATEGORIES: ('All' | GalleryPhoto['category'])[] = [
  'All',
  'College Campus',
  'College Events',
  'Cultural Programs',
  'Seminars',
  'Annual Functions'
];

export const HomeSections: React.FC<HomeSectionsProps> = ({
  notices,
  onNavigate,
  onOpenNotice,
  onOpenGalleryPhoto
}) => {
  const [noticeFilter, setNoticeFilter] = useState<NoticeCategory>('All');
  const [aboutTab, setAboutTab] = useState<'history' | 'vision' | 'administration'>('history');
  const [facultyFilter, setFacultyFilter] = useState<'All' | 'Arts & Humanities' | 'Science' | 'Commerce'>('All');
  const [galleryFilter, setGalleryFilter] = useState<'All' | GalleryPhoto['category']>('All');

  const filteredNotices = filterNotices(notices, noticeFilter, '').slice(0, 6);
  const filteredDepartments =
    facultyFilter === 'All'
      ? COLLEGE_DEPARTMENTS
      : COLLEGE_DEPARTMENTS.filter((d) => d.faculty === facultyFilter);

  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((g) => g.category === galleryFilter);

  return (
    <div className="bg-white">
      {/* A. Welcome to Balurghat College & Institutional Overview */}
      <section className="py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#078DBD]">
              Institutional Heritage · Since 1948
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102F70] mt-2">
              Welcome to Balurghat College
            </h2>
            <div className="mt-4 space-y-4 text-[15px] sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              <p>
                Founded in 1948 in the historic town of Balurghat in Dakshin Dinajpur, West Bengal,
                Balurghat College stands as a premier centre of higher education in North Bengal.
                Affiliated to the University of Gour Banga, the institution serves generations of
                learners across Arts, Science, and Commerce disciplines.
              </p>
              <p>
                Committed to academic rigour, equitable access, and civic responsibility, the
                college offers Undergraduate programmes under the NEP 2020 curriculum framework
                alongside Postgraduate studies, supported by well-equipped laboratories, a central
                library, and active NSS and NCC units.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="bg-college-gradient hover:brightness-110 text-white font-semibold text-sm px-5 py-2.5 rounded-md shadow-sm inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>Read More</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('academics')}
                className="border border-[#164A91] text-[#102F70] hover:bg-[#EAF4FC] font-semibold text-sm px-5 py-2.5 rounded-md transition-colors cursor-pointer"
              >
                Explore Academic Departments
              </button>
            </div>
          </div>

          {/* Institutional Facts Strip */}
          <div className="lg:col-span-5 bg-[#EAF4FC] border border-[#078DBD]/25 rounded-xl p-6 sm:p-7">
            <h3 className="font-serif text-lg font-bold text-[#102F70] pb-3 border-b border-[#078DBD]/20">
              Institutional Profile
            </h3>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-slate-200">
                <dt className="text-xs font-medium text-slate-500">Year Established</dt>
                <dd className="font-mono text-2xl font-bold text-[#102F70] mt-1 tabular-nums">1948</dd>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200">
                <dt className="text-xs font-medium text-slate-500">Academic Streams</dt>
                <dd className="text-base font-bold text-[#164A91] mt-1">Arts · Science · Commerce</dd>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200 col-span-2">
                <dt className="text-xs font-medium text-slate-500">University Affiliation</dt>
                <dd className="text-sm font-semibold text-[#102F70] mt-1">
                  University of Gour Banga (Malda, West Bengal)
                </dd>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200 col-span-2">
                <dt className="text-xs font-medium text-slate-500">Official Office Contact</dt>
                <dd className="text-sm font-mono font-semibold text-[#078DBD] mt-1 tabular-nums">
                  {COLLEGE_IDENTITY.phone} · {COLLEGE_IDENTITY.location}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* B. About Our College & 8. Principal's Message */}
      <section className="py-12 sm:py-16 bg-[#EAF4FC]/60 border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 cols: About Our College */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#078DBD]">
                    About Our College
                  </p>
                  <h2 className="font-serif text-2xl font-bold text-[#102F70] mt-1">
                    Heritage, Mission & Governance
                  </h2>
                </div>
                {/* Interactive Segmented Tabs */}
                <div className="flex items-center gap-1 p-1 bg-[#EAF4FC] rounded-lg border border-[#078DBD]/20">
                  {(
                    [
                      { id: 'history', label: 'History' },
                      { id: 'vision', label: 'Vision & Mission' },
                      { id: 'administration', label: 'Administration' }
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setAboutTab(tab.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        aboutTab === tab.id
                          ? 'bg-college-gradient-deep text-white shadow-sm'
                          : 'text-[#102F70] hover:bg-white/70'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 text-[15px] text-slate-700 leading-relaxed space-y-3">
                {aboutTab === 'history' && (
                  <>
                    <p>
                      Established in 1948 in the wake of India&apos;s independence, Balurghat
                      College was founded by local educationists and citizens to bring accessible
                      higher education to South Dinajpur. Over seven decades, the institution has
                      grown from modest beginnings into a multi-faculty degree college offering
                      Honours, General, and Postgraduate programmes.
                    </p>
                    <p>
                      Recognised by the UGC and affiliated to the University of Gour Banga, the
                      college continues to uphold its founding commitment to intellectual growth and
                      regional empowerment.
                    </p>
                  </>
                )}
                {aboutTab === 'vision' && (
                  <>
                    <p>
                      <strong className="text-[#102F70]">Vision:</strong> To nurture informed,
                      ethical, and socially responsible citizens through inclusive undergraduate and
                      postgraduate education rooted in scientific temper and humanistic values.
                    </p>
                    <p>
                      <strong className="text-[#102F70]">Mission:</strong> To deliver structured
                      academic instruction across Arts, Science, and Commerce; promote departmental
                      research and library resources; and encourage holistic student participation
                      through NSS, NCC, cultural, and sports initiatives.
                    </p>
                  </>
                )}
                {aboutTab === 'administration' && (
                  <>
                    <p>
                      College governance is overseen by the duly constituted Governing Body, working
                      in coordination with the Office of the Principal, the Internal Quality
                      Assurance Cell (IQAC), and departmental academic committees under West Bengal
                      Higher Education and University of Gour Banga statutes.
                    </p>
                    <p>
                      Official staff directories, statutory committee rosters, and administrative
                      notifications are maintained by the College Office.
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Affiliated to University of Gour Banga · UGC Recognized
              </span>
              <button
                type="button"
                onClick={() =>
                  onNavigate(aboutTab === 'administration' ? 'administration' : 'about')
                }
                className="text-sm font-semibold text-[#164A91] hover:text-[#078DBD] inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Explore Full Section</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right 5 cols: Principal's Message (No invented name or photo) */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="bg-college-gradient text-white px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#EAF4FC]/90 font-semibold">
                  Leadership Desk
                </p>
                <h2 className="font-serif text-xl font-bold">Principal&apos;s Message</h2>
              </div>
              <div
                aria-hidden="true"
                className="w-8 h-8 rounded bg-college-reference-swatch border border-white/30"
                title="Institutional theme swatch"
              />
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-4">
                  {/* Editable Portrait Placeholder */}
                  <div className="w-24 h-28 rounded-lg bg-[#EAF4FC] border border-[#078DBD]/30 flex flex-col items-center justify-center text-center p-2 shrink-0">
                    <UserCircle2 className="w-10 h-10 text-[#164A91]" aria-hidden="true" />
                    <span className="text-[10px] font-medium text-[#102F70] mt-1 leading-tight">
                      Official Photo Placeholder
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#102F70]">
                      {COLLEGE_IDENTITY.principalNamePlaceholder}
                    </h3>
                    <p className="text-xs font-semibold text-[#078DBD] mt-0.5">
                      {COLLEGE_IDENTITY.principalDesignation}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Balurghat College · Est. 1948
                    </p>
                  </div>
                </div>

                <blockquote className="mt-4 text-sm text-slate-700 leading-relaxed font-serif italic bg-[#EAF4FC]/50 p-4 rounded-lg border border-[#078DBD]/15">
                  &ldquo;Welcome to Balurghat College. Since 1948, our institution has remained
                  dedicated to widening educational opportunity, cultivating disciplined inquiry,
                  and supporting every student&apos;s academic and civic journey.&rdquo;
                </blockquote>
              </div>

              <div className="mt-5 flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-[11px] text-slate-500">
                  Editable official profile & message slot
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('about', 'principal')}
                  className="bg-college-gradient-deep hover:brightness-110 text-white text-xs font-semibold px-4 py-2 rounded-md inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Read More</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Latest Announcements & D. Admission Section */}
      <section className="py-12 sm:py-16 border-b border-slate-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* C. Latest Announcements (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#078DBD]">
                  Official Notice Board
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#102F70] mt-1">
                  Latest Announcements
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('notices')}
                className="text-sm font-semibold text-[#164A91] hover:text-[#078DBD] inline-flex items-center gap-1 cursor-pointer"
              >
                <span>View Notice Archive</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter announcements by category"
              className="flex flex-wrap gap-1.5 pb-4 border-b border-slate-200"
            >
              {NOTICE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={noticeFilter === category}
                  onClick={() => setNoticeFilter(category)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    noticeFilter === category
                      ? 'bg-college-gradient-deep text-white'
                      : 'bg-[#EAF4FC] text-[#102F70] hover:bg-[#d7ecfa]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Notice List */}
            <div className="divide-y divide-slate-200 border-b border-slate-200">
              {filteredNotices.map((notice) => (
                <article key={notice.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => onOpenNotice(notice.id)}
                    className="w-full text-left group cursor-pointer flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#078DBD]">{notice.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{notice.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{notice.refNo}</span>
                      </div>
                      <h3 className="text-sm sm:text-[15px] font-semibold text-[#102F70] group-hover:text-[#078DBD] transition-colors mt-1">
                        {notice.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2">
                        {notice.summary}
                      </p>
                    </div>
                    <span className="shrink-0 mt-1 text-xs font-semibold text-[#164A91] group-hover:text-[#078DBD] inline-flex items-center gap-0.5">
                      <span>View</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>

          {/* D. Admission Section (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-[#EAF4FC] border border-[#078DBD]/25 rounded-xl p-6 sm:p-7 h-full flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#078DBD]">
                  Admissions 2026–27
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#102F70] mt-1">
                  Admission Portal & Desk
                </h2>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                  Centralised Undergraduate and University-regulated Postgraduate admissions for the
                  2026–27 session.
                </p>

                <div className="mt-5 space-y-2.5">
                  {[
                    {
                      title: 'Undergraduate Admission (NEP 2020)',
                      desc: 'B.A. / B.Sc. / B.Com. via West Bengal Centralised Admission Portal',
                      action: () => onNavigate('admissions', 'ug-admission')
                    },
                    {
                      title: 'Postgraduate Admission 2026',
                      desc: 'M.A. / M.Sc. / M.Com. programmes affiliated to University of Gour Banga',
                      action: () => onNavigate('admissions', 'pg-admission')
                    },
                    {
                      title: 'Online Admission & Document Checklist',
                      desc: 'Verification rules, ABC ID requirements, and seat matrix info',
                      action: () => onNavigate('admissions', 'guidelines')
                    },
                    {
                      title: 'Merit List & Admission Guidelines',
                      desc: 'Counselling schedules and provisional merit list updates',
                      action: () => onNavigate('admissions', 'merit-list')
                    },
                    {
                      title: 'Admission Cancellation Format',
                      desc: 'Official withdrawal form & fee refund procedure',
                      action: () => onOpenNotice('notice-admission-cancellation-format')
                    }
                  ].map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={item.action}
                      className="w-full text-left bg-white hover:bg-[#102F70] group p-3.5 rounded-lg border border-slate-200 transition-colors cursor-pointer flex items-center justify-between gap-3"
                    >
                      <div>
                        <h3 className="text-sm font-semibold text-[#102F70] group-hover:text-white transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 group-hover:text-white/80 transition-colors mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-[#078DBD] group-hover:text-white shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="mt-6 w-full bg-college-gradient hover:brightness-110 text-white font-semibold text-sm py-3 px-4 rounded-md shadow-sm transition-all cursor-pointer"
              >
                Open Full Admission Information
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* E. Academic Information */}
      <section className="py-12 sm:py-16 bg-[#EAF4FC]/45 border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#078DBD]">
                Academic Information
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#102F70] mt-1">
                Departments, Courses & Academic Calendar
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Arts & Humanities', 'Science', 'Commerce'] as const).map((stream) => (
                <button
                  key={stream}
                  type="button"
                  onClick={() => setFacultyFilter(stream)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    facultyFilter === stream
                      ? 'bg-college-gradient-deep text-white'
                      : 'bg-white text-[#102F70] border border-slate-200 hover:bg-[#EAF4FC]'
                  }`}
                >
                  {stream}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredDepartments.map((dept) => (
              <div
                key={dept.id}
                className="bg-white rounded-lg border border-slate-200 p-5 flex flex-col justify-between hover:border-[#078DBD] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-[#078DBD]">{dept.faculty}</span>
                    <span className="font-mono font-semibold text-[#164A91]">
                      {dept.levels.join(' · ')}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#102F70] mt-1.5">
                    Department of {dept.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {dept.overview}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                  {dept.hodPlaceholder}
                </div>
              </div>
            ))}
          </div>

          {/* Academic Summary Action Strip */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => onNavigate('academics', 'ug-courses')}
              className="bg-white hover:bg-[#102F70] group border border-slate-200 rounded-lg p-5 text-left transition-colors cursor-pointer"
            >
              <BookOpen className="w-5 h-5 text-[#078DBD] group-hover:text-white" aria-hidden="true" />
              <h3 className="font-semibold text-base text-[#102F70] group-hover:text-white mt-2.5">
                Undergraduate & Postgraduate Courses
              </h3>
              <p className="text-xs text-slate-600 group-hover:text-white/80 mt-1">
                4-Year Honours & 3-Year Multidisciplinary UG (NEP 2020) and PG Degree Programmes.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('academics', 'faculty')}
              className="bg-white hover:bg-[#102F70] group border border-slate-200 rounded-lg p-5 text-left transition-colors cursor-pointer"
            >
              <Users className="w-5 h-5 text-[#078DBD] group-hover:text-white" aria-hidden="true" />
              <h3 className="font-semibold text-base text-[#102F70] group-hover:text-white mt-2.5">
                Faculty Information Directory
              </h3>
              <p className="text-xs text-slate-600 group-hover:text-white/80 mt-1">
                Department-wise faculty structure (editable official directory ready for staff data).
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('academics', 'calendar')}
              className="bg-white hover:bg-[#102F70] group border border-slate-200 rounded-lg p-5 text-left transition-colors cursor-pointer"
            >
              <Calendar className="w-5 h-5 text-[#078DBD] group-hover:text-white" aria-hidden="true" />
              <h3 className="font-semibold text-base text-[#102F70] group-hover:text-white mt-2.5">
                Academic Calendar ({ACADEMIC_CALENDAR_HIGHLIGHTS.length} Key Milestones)
              </h3>
              <p className="text-xs text-slate-600 group-hover:text-white/80 mt-1">
                Semester schedule, internal assessments, and University examination windows.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* F. Student Corner & G. Important Links */}
      <section className="py-12 sm:py-16 border-b border-slate-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* F. Student Corner (6 cols) */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#078DBD]">
              Student Services
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#102F70] mt-1 mb-5">
              Student Corner
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                {
                  label: 'Student Login',
                  desc: 'Access student ERP & academic profile',
                  icon: GraduationCap,
                  action: () => onNavigate('student-login')
                },
                {
                  label: 'Student Notices',
                  desc: 'Official circulars & class announcements',
                  icon: ClipboardList,
                  action: () => onNavigate('notices')
                },
                {
                  label: 'Results',
                  desc: 'UG & PG examination results & PPR/PPS',
                  icon: Award,
                  action: () => onNavigate('student-corner', 'results')
                },
                {
                  label: 'Scholarships',
                  desc: 'SVMCM, OASIS, Aikyashree & Kanyashree',
                  icon: FileText,
                  action: () => onNavigate('student-corner', 'scholarships')
                },
                {
                  label: 'Library',
                  desc: 'Central Library catalogue & N-LIST access',
                  icon: Library,
                  action: () => onNavigate('library')
                },
                {
                  label: 'Student Support',
                  desc: 'ABC ID, Provisional Cert. & Grievance Desk',
                  icon: HelpCircle,
                  action: () => onNavigate('student-corner', 'support')
                }
              ].map((card) => {
                const IconComponent = card.icon;
                return (
                  <button
                    key={card.label}
                    type="button"
                    onClick={card.action}
                    className="bg-[#EAF4FC] hover:bg-college-gradient group p-4 rounded-lg border border-[#078DBD]/25 text-left transition-all cursor-pointer flex items-start gap-3"
                  >
                    <div className="p-2 rounded-md bg-white text-[#164A91] group-hover:bg-white/20 group-hover:text-white shrink-0">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#102F70] group-hover:text-white">
                        {card.label}
                      </h3>
                      <p className="text-xs text-slate-600 group-hover:text-white/85 mt-0.5">
                        {card.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* G. Important Links (6 cols) */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#078DBD]">
              Statutory & Quality Portals
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#102F70] mt-1 mb-5">
              Important Links
            </h2>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white">
              {IMPORTANT_LINKS.map((link) => {
                if (link.externalUrl) {
                  return (
                    <a
                      key={link.id}
                      href={link.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[#EAF4FC] transition-colors group"
                    >
                      <div className="flex items-start gap-3">
                        <Landmark
                          className="w-4 h-4 text-[#078DBD] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-sm font-semibold text-[#102F70] group-hover:text-[#078DBD]">
                            {link.title}
                          </span>
                          <p className="text-xs text-slate-600">{link.description}</p>
                        </div>
                      </div>
                      <ExternalLink
                        className="w-4 h-4 text-slate-400 group-hover:text-[#078DBD] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  );
                }

                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => link.pageId && onNavigate(link.pageId)}
                    className="w-full text-left flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[#EAF4FC] transition-colors group cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      {link.title === 'NAAC' || link.title === 'IQAC' || link.title === 'NIRF' ? (
                        <ShieldCheck
                          className="w-4 h-4 text-[#078DBD] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Compass
                          className="w-4 h-4 text-[#078DBD] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <span className="text-sm font-semibold text-[#102F70] group-hover:text-[#078DBD]">
                          {link.title}
                        </span>
                        <p className="text-xs text-slate-600">{link.description}</p>
                      </div>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 text-slate-400 group-hover:text-[#078DBD] shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* H. Photo Gallery */}
      <section className="py-12 sm:py-16 bg-[#EAF4FC]/45">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#078DBD]">
                Campus Life & Heritage
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#102F70] mt-1">
                Photo Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    galleryFilter === cat
                      ? 'bg-college-gradient-deep text-white'
                      : 'bg-white text-[#102F70] border border-slate-200 hover:bg-[#EAF4FC]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGallery.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenGalleryPhoto(photo)}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden text-left hover:border-[#078DBD] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAF4FC] relative">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute bottom-2.5 right-2.5 bg-[#102F70]/80 text-white text-[11px] font-medium px-2.5 py-1 rounded flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" aria-hidden="true" />
                    <span>View</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#078DBD]">{photo.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{photo.year}</span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#102F70] mt-1 group-hover:text-[#078DBD] transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
