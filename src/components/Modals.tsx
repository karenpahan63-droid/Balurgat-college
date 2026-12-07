import React, { useEffect } from 'react';
import { X, Calendar, FileText, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import type { GalleryPhoto } from '../data/collegeData';
import type { NoticeItem, PageId } from '../types/college';

interface NoticeModalProps {
  notice: NoticeItem | null;
  onClose: () => void;
  onNavigate: (pageId: PageId) => void;
}

export const NoticeModal: React.FC<NoticeModalProps> = ({ notice, onClose, onNavigate }) => {
  useEffect(() => {
    if (!notice) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [notice, onClose]);

  if (!notice) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102F70]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-college-gradient text-white px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#EAF4FC]">
              <span className="font-semibold">{notice.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {notice.date}
              </span>
            </div>
            <h2 id="notice-modal-title" className="font-serif text-lg sm:text-xl font-bold mt-1">
              {notice.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice dialog"
            className="p-1.5 rounded-md bg-white/15 hover:bg-white/25 text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="flex items-center justify-between text-xs text-slate-500 pb-3 border-b border-slate-200">
            <span className="font-mono inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#078DBD]" aria-hidden="true" />
              Ref: {notice.refNo}
            </span>
            {notice.isPlaceholder && (
              <span className="text-[11px] text-[#164A91] font-medium">
                Editable Official Notice Template
              </span>
            )}
          </div>

          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            {notice.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 bg-[#EAF4FC]/60 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#102F70] border border-slate-300 bg-white rounded-md hover:bg-slate-50 cursor-pointer"
          >
            Close
          </button>
          {notice.targetPageId && (
            <button
              type="button"
              onClick={() => {
                const target = notice.targetPageId!;
                onClose();
                onNavigate(target);
              }}
              className="bg-college-gradient-deep hover:brightness-110 text-white text-xs font-semibold px-4 py-2 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{notice.targetActionLabel || 'Open Section'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface GalleryModalProps {
  photo: GalleryPhoto | null;
  photos: GalleryPhoto[];
  onClose: () => void;
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

export const GalleryLightboxModal: React.FC<GalleryModalProps> = ({
  photo,
  photos,
  onClose,
  onSelectPhoto
}) => {
  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [photo, onClose]);

  if (!photo) return null;

  const currentIdx = photos.findIndex((p) => p.id === photo.id);
  const prevPhoto = photos[(currentIdx - 1 + photos.length) % photos.length];
  const nextPhoto = photos[(currentIdx + 1) % photos.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102F70]/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl overflow-hidden shadow-2xl max-w-3xl w-full border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-college-gradient-deep text-white px-5 py-3.5 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#7CD6FA] font-semibold">
              {photo.category} · {photo.year}
            </p>
            <h2 id="gallery-modal-title" className="font-serif text-lg font-bold">
              {photo.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo lightbox"
            className="p-1.5 rounded bg-white/15 hover:bg-white/25 text-white cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-slate-950 aspect-[16/10] flex items-center justify-center">
          <img
            src={photo.image}
            alt={photo.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
          <button
            type="button"
            onClick={() => onSelectPhoto(prevPhoto)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#102F70]/80 hover:bg-[#078DBD] text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSelectPhoto(nextPhoto)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#102F70]/80 hover:bg-[#078DBD] text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-3.5 bg-white flex items-center justify-between gap-4 text-xs sm:text-sm text-slate-700">
          <p>{photo.caption}</p>
          <span className="font-mono text-xs text-slate-500 shrink-0 tabular-nums">
            {currentIdx + 1} / {photos.length}
          </span>
        </div>
      </div>
    </div>
  );
};
