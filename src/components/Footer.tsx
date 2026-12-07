import React from 'react';
import { Phone, Mail, MapPin, Users } from 'lucide-react';
import { CollegeCrest } from './CollegeCrest';
import { COLLEGE_IDENTITY } from '../data/collegeData';
import { formatVisitorCount } from '../utils/collegeLogic';
import type { PageId } from '../types/college';

interface FooterProps {
  visitorCount: number | null;
  onNavigate: (pageId: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ visitorCount, onNavigate }) => {
  return (
    <footer className="bg-college-gradient text-white border-t border-[#102F70]/40">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* College Information (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <CollegeCrest className="w-12 h-12 shrink-0" />
              <div>
                <h2 className="font-serif text-lg font-bold tracking-wide text-white">
                  {COLLEGE_IDENTITY.shortName}
                </h2>
                <p className="text-xs text-[#EAF4FC] font-medium">
                  {COLLEGE_IDENTITY.established}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              {COLLEGE_IDENTITY.affiliation}. Serving higher education in Arts, Science, and
              Commerce across Dakshin Dinajpur and North Bengal.
            </p>
            <div className="space-y-2 text-xs text-white/90 pt-1">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#7CD6FA] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COLLEGE_IDENTITY.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#7CD6FA] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${COLLEGE_IDENTITY.phone.replace(/[^0-9]/g, '')}`}
                  className="font-mono hover:underline tabular-nums"
                >
                  {COLLEGE_IDENTITY.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#7CD6FA] shrink-0" aria-hidden="true" />
                <span>{COLLEGE_IDENTITY.emailPlaceholder}</span>
              </div>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#7CD6FA] mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {(
                [
                  { label: 'About Us', pageId: 'about' },
                  { label: 'Admissions', pageId: 'admissions' },
                  { label: 'Academics', pageId: 'academics' },
                  { label: 'Library', pageId: 'library' },
                  { label: 'Student Corner', pageId: 'student-corner' }
                ] as const
              ).map((item) => (
                <li key={item.pageId}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.pageId)}
                    className="text-white/90 hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#7CD6FA] mb-3.5">
              Important Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {(
                [
                  { label: 'NAAC', pageId: 'naac' },
                  { label: 'IQAC', pageId: 'iqac' },
                  { label: 'NIRF', pageId: 'nirf' },
                  { label: 'NSS & NCC', pageId: 'nss-ncc' },
                  { label: 'Alumni', pageId: 'alumni' }
                ] as const
              ).map((item) => (
                <li key={item.pageId}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.pageId)}
                    className="text-white/90 hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Google Maps Location Section (4 cols) */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#7CD6FA] mb-3.5">
              Campus Location Map
            </h3>
            <div className="rounded-lg overflow-hidden border border-white/25 bg-[#102F70] h-44">
              <iframe
                title="Balurghat College Campus Map"
                src="https://maps.google.com/maps?q=Balurghat%20College,%20Balurghat,%20West%20Bengal%20733101&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Visitor Counter Strip */}
      <div className="bg-[#091D48] border-t border-white/15">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/85">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} Balurghat College. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-white hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-white/30">|</span>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-white hover:underline cursor-pointer"
            >
              Terms and Conditions
            </button>
            <span aria-hidden="true" className="text-white/30">|</span>
            <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded border border-white/20">
              <Users className="w-3.5 h-3.5 text-[#7CD6FA]" aria-hidden="true" />
              <span>Visitors:</span>
              <span className="font-mono font-semibold text-white tabular-nums">
                {visitorCount !== null ? formatVisitorCount(visitorCount) : '------'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
