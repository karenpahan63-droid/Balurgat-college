import React, { useState } from 'react';
import { Megaphone, Pause, Play, ChevronRight } from 'lucide-react';
import type { NoticeItem } from '../types/college';

interface FlashNewsTickerProps {
  notices: NoticeItem[];
  onOpenNotice: (noticeId: string) => void;
  onViewAllNotices: () => void;
}

export const FlashNewsTicker: React.FC<FlashNewsTickerProps> = ({
  notices,
  onOpenNotice,
  onViewAllNotices
}) => {
  const [paused, setPaused] = useState(false);
  const flashItems = notices.filter((n) => n.isFlash);
  const itemsToDisplay = flashItems.length > 0 ? flashItems : notices.slice(0, 5);

  return (
    <section
      aria-label="Flash news announcements"
      className="bg-[#EAF4FC] border-y border-[#078DBD]/25"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-stretch">
        {/* Label */}
        <div className="bg-college-gradient-deep text-white px-3.5 sm:px-5 py-2.5 flex items-center gap-2 shrink-0 font-bold text-xs sm:text-sm tracking-wide">
          <Megaphone className="w-4 h-4 text-[#7CD6FA] shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">FLASH NEWS</span>
        </div>

        {/* Scrolling Ticker Viewport */}
        <div className="flash-ticker-viewport flex-1 overflow-hidden flex items-center px-3">
          <div
            className="animate-flash-marquee items-center gap-8"
            data-paused={paused ? 'true' : 'false'}
          >
            {[...itemsToDisplay, ...itemsToDisplay].map((notice, idx) => (
              <button
                key={`${notice.id}-${idx}`}
                type="button"
                onClick={() => onOpenNotice(notice.id)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#102F70] hover:text-[#078DBD] transition-colors whitespace-nowrap cursor-pointer py-1"
              >
                <span className="font-mono text-[11px] text-[#164A91] tabular-nums">
                  {notice.date}
                </span>
                <span aria-hidden="true" className="text-[#078DBD]">·</span>
                <span className="underline decoration-[#078DBD]/40 underline-offset-4 hover:decoration-[#078DBD]">
                  {notice.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Ticker Controls */}
        <div className="flex items-center gap-1.5 pl-2 shrink-0 border-l border-[#078DBD]/20">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume announcement ticker' : 'Pause announcement ticker'}
            className="p-2 text-[#102F70] hover:text-[#078DBD] transition-colors cursor-pointer"
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onViewAllNotices}
            className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#164A91] hover:text-[#078DBD] px-2 py-1.5 whitespace-nowrap cursor-pointer"
          >
            <span>All Notices</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
