/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { GetStartedPage } from './pages/GetStartedPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { VisionPage } from './pages/VisionPage';
import { NavigateOptions, PageId, ServiceTrackId } from './types';

const AMBIENT_VIDEO_SRC =
  'https://res.cloudinary.com/axwat6wb/video/upload/v1796571225/715472825_1796549140959562.mp4';

function pageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'about' || hash === 'services' || hash === 'vision' || hash === 'get-started') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => pageFromHash());
  const [preselectedTrack, setPreselectedTrack] = useState<ServiceTrackId | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(pageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageId, options?: NavigateOptions) => {
    if (options?.preselectedTrack) {
      setPreselectedTrack(options.preselectedTrack);
    }
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-black text-zinc-100">
        {/* Persistent Transparent Atmospheric Backdrop Video across all pages */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <video
            src={AMBIENT_VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

        <main className="relative z-10 flex-1 bg-transparent">
          <AnimatePresence mode="wait">
            {currentPage === 'home' && <HomePage key="home" onNavigate={handleNavigate} />}
            {currentPage === 'about' && <AboutPage key="about" onNavigate={handleNavigate} />}
            {currentPage === 'services' && (
              <ServicesPage key="services" onNavigate={handleNavigate} />
            )}
            {currentPage === 'vision' && <VisionPage key="vision" onNavigate={handleNavigate} />}
            {currentPage === 'get-started' && (
              <GetStartedPage
                key="get-started"
                initialTrack={preselectedTrack}
                onNavigate={handleNavigate}
              />
            )}
          </AnimatePresence>
        </main>

        <div className="relative z-10">
          <Footer onNavigate={handleNavigate} />
        </div>
      </div>
    </MotionConfig>
  );
}
