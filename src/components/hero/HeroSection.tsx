import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Headphones, Pause } from 'lucide-react';
import { useGlobalAudio } from '../../audio/GlobalAudioProvider';
import { MounirPortrait } from './MounirPortrait';
import { NileWaves } from '../nubian/NileWaves';
import { NubianPatternBorder } from '../nubian/NubianPatternBorder';
import { NubianStarMotif } from '../nubian/NubianStarMotif';

export const HeroSection: React.FC = () => {
  const { isPlaying, currentTrack, selectTrack, togglePlayPause } = useGlobalAudio();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleStartStory = () => {
    document.getElementById('chapter-roots')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleListenMounir = () => {
    if (isPlaying) {
      togglePlayPause();
    } else {
      selectTrack(currentTrack.id || 'el-leila-ya-samra', true);
    }
  };

  return (
    <>
      <section
        id="hero"
        aria-label="الافتتاحية — محمد منير، حكاية صوت لا يغيب"
        className="relative w-full overflow-hidden bg-[#0B1418] pt-16 sm:pt-20 lg:h-[calc(100svh-88px)] lg:min-h-[520px] lg:max-h-[920px] flex flex-col justify-between"
      >
        {/* Subtle atmospheric Nile grain */}
        <div aria-hidden="true" className="nile-grain pointer-events-none absolute inset-0 z-0" />

        {/* Clean Atmospheric Nile Night Lighting (no doorway clash behind portrait) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 22% 54%, rgba(18, 57, 71, 0.36) 0%, rgba(11, 20, 24, 0.88) 54%, rgba(11, 20, 24, 1) 100%)',
            }}
          />

          {/* Faint eight-point Nubian star watermark in upper right */}
          <div className="absolute top-20 right-4 sm:right-12 lg:right-[6%] opacity-[0.06]">
            <NubianStarMotif size={210} />
          </div>
        </div>

        {/* DESKTOP FLUSH-LEFT PORTRAIT (z-10, anchored flush left & bottom, rises behind the z-20 Nile waves) */}
        <div
          dir="ltr"
          className="hidden lg:flex pointer-events-none absolute left-0 bottom-0 z-10 items-end justify-start w-[50vw] max-w-[740px]"
        >
          <div className="w-full max-w-[min(50vw,calc((100svh-160px)*1.169),680px)]">
            <MounirPortrait mode="cycle" preferSmile={isPlaying} priority={true} flushLeft={true} />
          </div>
        </div>

        {/* MAIN STAGE CONTENT */}
        <div
          dir="ltr"
          className="relative z-30 mx-auto flex-1 w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16 flex flex-col lg:flex-row lg:items-center lg:justify-end gap-5 pt-4 sm:pt-6 pb-10 lg:pb-12"
        >
          {/* MOBILE / TABLET PORTRAIT (centered, uncropped headroom, soft alpha edges) */}
          <div className="lg:hidden flex items-end justify-center w-full">
            <div className="w-full max-w-[330px] sm:max-w-[420px] md:max-w-[460px]">
              <MounirPortrait mode="cycle" preferSmile={isPlaying} priority={true} />
            </div>
          </div>

          {/* ARABIC-FIRST EDITORIAL TYPOGRAPHY COLUMN (Desktop right half, always fits above fold) */}
          <div
            dir="rtl"
            className="w-full lg:w-[50%] xl:w-[48%] flex flex-col items-start justify-center text-right"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-2.5 sm:mb-3.5"
            >
              <NubianStarMotif size={20} />
              <span className="h-px w-8 bg-[#D19A54]/70" aria-hidden="true" />
              <span className="text-xs sm:text-[13px] font-medium text-[#D19A54]">
                1954 — 2026 · النوبة، مصر
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-ar-display text-[40px] leading-[1.12] sm:text-[56px] lg:text-[clamp(48px,6.2vh,76px)] font-bold text-[#F2E7D6]"
            >
              محمد منير
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-1.5 sm:mt-2 font-ar-display text-2xl sm:text-3xl lg:text-[clamp(22px,3.2vh,32px)] font-semibold text-[#D19A54]"
            >
              حكاية صوت لا يغيب
            </motion.p>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{ transformOrigin: 'right' }}
              className="my-3.5 sm:my-4 flex items-center gap-3 w-full max-w-md"
            >
              <div className="h-px flex-1 bg-[#36515A]" />
              <span className="h-2 w-2 rotate-45 border border-[#D19A54]" aria-hidden="true" />
              <div className="h-px w-12 bg-[#D19A54]/60" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="max-w-xl text-base sm:text-[17px] leading-[1.8] text-[#F2E7D6]/90"
            >
              ملك الغناء الذي حمل النوبة في صوته، ووصل بها إلى قلوب أجيال كاملة.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.46 }}
              lang="en"
              dir="ltr"
              className="mt-3.5 sm:mt-4 self-end sm:self-start text-left border-l-2 border-[#D19A54]/50 pl-3.5"
            >
              <p className="font-en-display text-base sm:text-xl font-medium tracking-[0.14em] text-[#F2E7D6]/85">
                MOHAMMED MOUNIR
              </p>
              <p className="font-en-ui text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#9DADA9]">
                A VOICE THAT NEVER FADES
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.54 }}
              className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3 w-full sm:w-auto"
            >
              <button
                type="button"
                onClick={handleStartStory}
                className="inline-flex h-11 sm:h-12 flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-xl bg-[#D19A54] px-6 sm:px-7 text-sm sm:text-base font-medium text-[#0B1418] transition-colors duration-200 hover:bg-[#DFA962] cursor-pointer"
              >
                <span>اكتشف الحكاية</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={handleListenMounir}
                className="inline-flex h-11 sm:h-12 flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-xl border border-[#36515A] bg-[#123947]/55 px-5 sm:px-6 text-sm sm:text-base font-medium text-[#F2E7D6] transition-colors duration-200 hover:border-[#D19A54]/70 hover:bg-[#123947] cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4 text-[#D19A54]" strokeWidth={2} />
                    <span>إيقاف الاستماع</span>
                  </>
                ) : (
                  <>
                    <Headphones className="h-4 w-4 text-[#D19A54]" strokeWidth={1.9} />
                    <span>استمع إلى منير</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>
        </div>

        {/* FOREGROUND NILE WAVES (z-20 — passes cleanly in front of the z-10 portrait base so nothing is ever cut) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 w-full">
          <NileWaves variant="subtle" animated={!reducedMotion} />
        </div>
      </section>

      {/* Clean Nubian Transition Frieze below the hero fold (never doubles up with the fixed player border) */}
      <div className="bg-[#0B1418] py-2.5 border-y border-[#123947]/80">
        <NubianPatternBorder height={24} opacity={0.75} />
      </div>
    </>
  );
};
