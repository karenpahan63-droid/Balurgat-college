/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { FlashNewsTicker } from './components/FlashNewsTicker';
import { HomeSections } from './components/HomeSections';
import { PortalPages } from './components/PortalPages';
import { FeedbackPortalView, LoginPortalView } from './components/PortalForms';
import { Footer } from './components/Footer';
import { GalleryLightboxModal, NoticeModal } from './components/Modals';
import { GALLERY_PHOTOS, type GalleryPhoto } from './data/collegeData';
import { OFFICIAL_NOTICES } from './data/serverNotices';
import type { NoticeItem, PageId } from './types/college';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [notices, setNotices] = useState<NoticeItem[]>(OFFICIAL_NOTICES);
  const [selectedNoticeId, setSelectedNoticeId] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  // Sync notices and record real server-side visitor count once per browser session
  useEffect(() => {
    fetch('/api/notices')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.notices) && data.notices.length > 0) {
          setNotices(data.notices);
        }
      })
      .catch(() => {});

    const sessionKey = 'bc_visitor_counted';
    const alreadyCounted = typeof window !== 'undefined' && sessionStorage.getItem(sessionKey);
    const endpoint = alreadyCounted ? '/api/visitors' : '/api/visitors/hit';
    const method = alreadyCounted ? 'GET' : 'POST';

    fetch(endpoint, { method })
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.count === 'number') {
          setVisitorCount(data.count);
          if (!alreadyCounted && typeof window !== 'undefined') {
            sessionStorage.setItem(sessionKey, '1');
          }
        }
      })
      .catch(() => {});
  }, []);

  const handleNavigate = useCallback((pageId: PageId, sectionAnchor?: string) => {
    setActivePage(pageId);
    if (sectionAnchor) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionAnchor);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSearchSubmit = useCallback((query: string) => {
    setSearchQuery(query);
    setActivePage('search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeNotice = notices.find((n) => n.id === selectedNoticeId) ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102F70]">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenNotice={(id) => setSelectedNoticeId(id)}
        searchQuery={searchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      <main className="flex-1">
        {activePage === 'home' ? (
          <>
            <HeroSlider onNavigate={handleNavigate} />
            <FlashNewsTicker
              notices={notices}
              onOpenNotice={(id) => setSelectedNoticeId(id)}
              onViewAllNotices={() => handleNavigate('notices')}
            />
            <HomeSections
              notices={notices}
              onNavigate={handleNavigate}
              onOpenNotice={(id) => setSelectedNoticeId(id)}
              onOpenGalleryPhoto={(photo) => setSelectedPhoto(photo)}
            />
          </>
        ) : activePage === 'student-login' ? (
          <LoginPortalView portal="student" onNavigate={handleNavigate} />
        ) : activePage === 'employee-login' ? (
          <LoginPortalView portal="employee" onNavigate={handleNavigate} />
        ) : activePage === 'feedback' ? (
          <FeedbackPortalView mode="feedback" onNavigate={handleNavigate} />
        ) : activePage === 'grievance' ? (
          <FeedbackPortalView mode="grievance" onNavigate={handleNavigate} />
        ) : (
          <PortalPages
            pageId={activePage}
            notices={notices}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onNavigate={handleNavigate}
            onOpenNotice={(id) => setSelectedNoticeId(id)}
            onOpenGalleryPhoto={(photo) => setSelectedPhoto(photo)}
          />
        )}
      </main>

      <Footer visitorCount={visitorCount} onNavigate={handleNavigate} />

      <NoticeModal
        notice={activeNotice}
        onClose={() => setSelectedNoticeId(null)}
        onNavigate={handleNavigate}
      />

      <GalleryLightboxModal
        photo={selectedPhoto}
        photos={GALLERY_PHOTOS}
        onClose={() => setSelectedPhoto(null)}
        onSelectPhoto={(photo) => setSelectedPhoto(photo)}
      />
    </div>
  );
}
