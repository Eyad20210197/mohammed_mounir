import React from 'react';
import { MotionConfig } from 'framer-motion';
import { GlobalAudioProvider } from './audio/GlobalAudioProvider';
import { DeferredAnalytics } from './components/analytics/DeferredAnalytics';
import { ResponsiveNavigation } from './components/navigation/ResponsiveNavigation';
import { HeroSection } from './components/hero/HeroSection';
import { LifeJourney } from './components/journey/LifeJourney';
import { GlobalMusicPlayer } from './components/player/GlobalMusicPlayer';

export const App: React.FC = () => {
  return (
    <>
      <MotionConfig reducedMotion="user">
        <GlobalAudioProvider>
          <div className="min-h-screen w-full bg-[#0B1418] text-[#F2E7D6]">
            {/* Skip to main content link for keyboard accessibility */}
            <a
              href="#main-story"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[60] focus:rounded-lg focus:bg-[#D19A54] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B1418]"
            >
              الانتقال إلى المحتوى الرئيسي
            </a>

            <ResponsiveNavigation />

            <main id="main-story">
              <HeroSection />
              <LifeJourney />
            </main>

            {/* Persistent Full-Width Custom Nubian Global Music Player */}
            <GlobalMusicPlayer />
          </div>
        </GlobalAudioProvider>
      </MotionConfig>
      <DeferredAnalytics />
    </>
  );
};

export default App;
