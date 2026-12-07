import React, { useState, useRef, useEffect } from 'react';
import {
  Phone,
  Mail,
  GraduationCap,
  UserCheck,
  MessageSquare,
  Award,
  ShieldAlert,
  Search,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight
} from 'lucide-react';
import { CollegeCrest } from './CollegeCrest';
import {
  COLLEGE_IDENTITY,
  HEADER_ACTION_CARDS,
  MAIN_NAV_ITEMS,
  type HeaderActionCard,
  type NavItem
} from '../data/collegeData';
import type { PageId } from '../types/college';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (pageId: PageId, sectionAnchor?: string) => void;
  onOpenNotice: (noticeId: string) => void;
  searchQuery: string;
  onSearchSubmit: (query: string) => void;
}

const CARD_SURFACE_STYLES: Record<HeaderActionCard['accentVariant'], string> = {
  teal: 'bg-gradient-to-b from-[#078DBD] to-[#164A91] border-[#078DBD]/40',
  royal: 'bg-gradient-to-b from-[#164A91] to-[#102F70] border-[#164A91]/40',
  navy: 'bg-gradient-to-b from-[#133D82] to-[#0C2356] border-[#102F70]/40',
  sky: 'bg-gradient-to-b from-[#0A7BA8] to-[#143F85] border-[#078DBD]/40',
  indigo: 'bg-gradient-to-b from-[#1A509C] to-[#102F70] border-[#164A91]/40'
};

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  onOpenNotice,
  searchQuery,
  onSearchSubmit
}) => {
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdownId(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      onSearchSubmit(localSearch.trim());
    }
  };

  const handleNavClick = (item: NavItem, e: React.MouseEvent) => {
    if (item.dropdown && item.dropdown.length > 0) {
      e.preventDefault();
      setOpenDropdownId((prev) => (prev === item.id ? null : item.id));
    } else {
      setOpenDropdownId(null);
      onNavigate(item.pageId);
    }
  };

  const handleActionCardClick = (card: HeaderActionCard) => {
    onOpenNotice(card.noticeId);
  };

  return (
    <header className="w-full relative z-40">
      {/* Layer 1: Top Utility Bar */}
      <div className="bg-college-utility text-white text-xs border-b border-white/15">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-y-2 gap-x-4">
          {/* Contact Details */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:${COLLEGE_IDENTITY.phone.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center gap-1.5 text-white/95 hover:text-[#EAF4FC] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#5CC8F0]" aria-hidden="true" />
              <span className="font-mono tabular-nums">{COLLEGE_IDENTITY.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 text-white/95 hover:text-[#EAF4FC] transition-colors whitespace-nowrap cursor-pointer"
              title={COLLEGE_IDENTITY.emailNote}
            >
              <Mail className="w-3.5 h-3.5 text-[#5CC8F0]" aria-hidden="true" />
              <span>{COLLEGE_IDENTITY.emailPlaceholder}</span>
            </button>
          </div>

          {/* Utility Actions & Search */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <nav aria-label="Utility navigation" className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <button
                type="button"
                onClick={() => onNavigate('student-login')}
                className="inline-flex items-center gap-1 hover:text-[#5CC8F0] transition-colors whitespace-nowrap cursor-pointer py-0.5"
              >
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Student Login</span>
              </button>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('employee-login')}
                className="inline-flex items-center gap-1 hover:text-[#5CC8F0] transition-colors whitespace-nowrap cursor-pointer py-0.5"
              >
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Employee Login</span>
              </button>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('feedback')}
                className="inline-flex items-center gap-1 hover:text-[#5CC8F0] transition-colors whitespace-nowrap cursor-pointer py-0.5"
              >
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Feedback</span>
              </button>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('nirf')}
                className="inline-flex items-center gap-1 hover:text-[#5CC8F0] transition-colors whitespace-nowrap cursor-pointer py-0.5"
              >
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                <span>NIRF</span>
              </button>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('grievance')}
                className="inline-flex items-center gap-1 hover:text-[#5CC8F0] transition-colors whitespace-nowrap cursor-pointer py-0.5"
              >
                <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Grievance Redressal</span>
              </button>
            </nav>

            {/* Compact Search Form */}
            <form onSubmit={handleSearchFormSubmit} className="flex items-center w-full sm:w-auto sm:ml-1" role="search">
              <label htmlFor="header-search-input" className="sr-only">
                Search Balurghat College website
              </label>
              <input
                id="header-search-input"
                type="search"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search notices, courses..."
                className="flex-1 sm:flex-none sm:w-44 px-2.5 py-1.5 sm:py-1 text-xs bg-white/15 text-white placeholder-white/75 border border-white/25 rounded-l focus:outline-none focus:bg-white focus:text-[#102F70] focus:placeholder-slate-400 transition-colors"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="px-2.5 py-1 bg-[#078DBD] hover:bg-[#099ed3] text-white border border-l-0 border-white/25 rounded-r transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Layer 2: Main College Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
          {/* Left: Institutional Identity */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3.5 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#078DBD] rounded"
          >
            <CollegeCrest className="w-14 h-14 sm:w-16 sm:h-16 shrink-0" />
            <div>
              <h1 className="font-serif text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight text-[#102F70] group-hover:text-[#164A91] transition-colors leading-tight">
                {COLLEGE_IDENTITY.name}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[#078DBD] mt-0.5">
                {COLLEGE_IDENTITY.established}
              </p>
              <p className="text-xs sm:text-[13px] text-slate-600">
                {COLLEGE_IDENTITY.affiliation}
              </p>
            </div>
          </button>

          {/* Right: 5 Official Announcement & Admission Action Cards */}
          <div
            aria-label="Important admission and student forms"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-wrap xl:justify-end gap-2.5"
          >
            {HEADER_ACTION_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handleActionCardClick(card)}
                className={`${CARD_SURFACE_STYLES[card.accentVariant]} text-white text-left px-3.5 py-2.5 rounded-lg border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-pointer xl:max-w-[185px] flex flex-col justify-between gap-1`}
              >
                <span className="text-[12px] font-semibold leading-snug flex items-start justify-between gap-1.5">
                  <span>{card.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-85" aria-hidden="true" />
                </span>
                <span className="text-[10.5px] text-white/85 leading-tight">{card.sublabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Layer 3: Main Navigation Bar */}
      <nav
        ref={navRef}
        aria-label="Main college navigation"
        className="bg-college-gradient text-white shadow-md sticky top-0 z-40 border-b border-[#102F70]/40"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          {/* Desktop Navigation (13 items) */}
          <div className="hidden lg:flex items-center justify-between">
            <ul className="flex items-center w-full justify-between">
              {MAIN_NAV_ITEMS.map((item) => {
                const isActive = activePage === item.pageId;
                const isOpen = openDropdownId === item.id;
                const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                return (
                  <li
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setOpenDropdownId(item.id)}
                    onMouseLeave={() => hasDropdown && setOpenDropdownId(null)}
                  >
                    <button
                      type="button"
                      onClick={(e) => handleNavClick(item, e)}
                      aria-expanded={hasDropdown ? isOpen : undefined}
                      aria-haspopup={hasDropdown ? 'menu' : undefined}
                      className={`inline-flex items-center gap-1 px-2 xl:px-2.5 py-3 text-[12.5px] xl:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                        isActive
                          ? 'border-white bg-white/15 text-white'
                          : 'border-transparent text-white/95 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {hasDropdown && isOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 top-full min-w-[235px] bg-white text-[#102F70] rounded-b-lg shadow-xl border border-slate-200 py-1.5 z-50"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setOpenDropdownId(null);
                            onNavigate(item.pageId);
                          }}
                          className="w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#078DBD] hover:bg-[#EAF4FC] border-b border-slate-100 cursor-pointer"
                        >
                          {item.label} Overview
                        </button>
                        {item.dropdown!.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onNavigate(sub.pageId, sub.sectionAnchor);
                            }}
                            className="w-full text-left px-4 py-2 text-[13px] font-medium text-slate-700 hover:bg-[#EAF4FC] hover:text-[#102F70] transition-colors cursor-pointer"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Mobile Navigation Bar (Compact to respect <= 15% mobile sticky cap) */}
          <div className="flex lg:hidden items-center justify-between py-2.5">
            <span className="text-sm font-semibold tracking-wide text-white">
              Navigation Menu
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer min-h-[40px]"
            >
              {mobileMenuOpen ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#102F70] border-t border-white/15 max-h-[75vh] overflow-y-auto">
            <div className="px-4 py-3 space-y-1">
              {MAIN_NAV_ITEMS.map((item) => {
                const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                const isExpanded = mobileExpandedId === item.id;
                return (
                  <div key={item.id} className="border-b border-white/10 last:border-b-0 pb-1">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate(item.pageId);
                          setMobileMenuOpen(false);
                        }}
                        className="flex-1 text-left py-2.5 px-2 text-sm font-medium text-white hover:text-[#5CC8F0] cursor-pointer"
                      >
                        {item.label}
                      </button>
                      {hasDropdown && (
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setMobileExpandedId((prev) => (prev === item.id ? null : item.id))
                          }
                          className="p-2.5 text-white/85 hover:text-white cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    {hasDropdown && isExpanded && (
                      <div className="pl-4 pb-2 space-y-1">
                        {item.dropdown!.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => {
                              onNavigate(sub.pageId, sub.sectionAnchor);
                              setMobileMenuOpen(false);
                            }}
                            className="block w-full text-left py-2 px-2 text-xs text-white/85 hover:text-white hover:bg-white/10 rounded cursor-pointer"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
