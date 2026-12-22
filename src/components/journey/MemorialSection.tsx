import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Disc3, ExternalLink, Pause, Play } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import { useGlobalAudio } from '../../audio/GlobalAudioProvider';
import { MounirPortrait } from '../hero/MounirPortrait';
import { NileWaves } from '../nubian/NileWaves';
import { NubianPalmTree } from '../nubian/NubianPalmTree';
import { NubianPatternBorder } from '../nubian/NubianPatternBorder';
import { NubianStarMotif } from '../nubian/NubianStarMotif';

export const MemorialSection: React.FC = () => {
  const { currentTrack, isPlaying, selectTrack } = useGlobalAudio();
  const farewellSongId = CHAPTERS.farewell.recommendedSongId ?? 'younes';
  const isFarewellPlaying = currentTrack.id === farewellSongId && isPlaying;

  const returnToMusicArchive = () => {
    document.getElementById('chapter-music')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="chapter-farewell"
      aria-labelledby="farewell-heading"
      className="relative w-full overflow-hidden bg-[#0B1418] pt-16 sm:pt-24"
    >
      <NileWaves variant="subtle" />

      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-8 bottom-24 w-48 opacity-20"
      >
        <NubianPalmTree opacity={0.6} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-8 bottom-24 w-48 opacity-20"
      >
        <NubianPalmTree opacity={0.6} mirrored />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 pt-10 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <NubianStarMotif size={34} opacity={0.85} className="mb-5" />
          <span className="font-en-ui text-[11px] uppercase tracking-[0.26em] text-[#D19A54]">
            CHAPTER 09 · FAREWELL
          </span>
          <h2
            id="farewell-heading"
            className="mt-2 font-ar-display text-2xl sm:text-3xl font-semibold text-[#C9C0B2]"
          >
            الوداع
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1 }}
          className="mx-auto mt-8 sm:mt-10 w-full max-w-[300px] sm:max-w-[380px]"
        >
          <MounirPortrait mode="normal" priority={false} showWarmLight={true} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.12 }}
          className="mt-8 space-y-6"
        >
          <p className="font-ar-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.3] text-[#F2E7D6]">
            رحل الجسد، وبقي الصوت.
          </p>

          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-[1.95] text-[#C9C0B2]">
            صوت عاش معنا، وحكى حكاياتنا، وسيظل حاضراً في ذاكرة أجيال لا تنتهي.
          </p>

          <div className="mx-auto flex items-center justify-center gap-3 py-2">
            <span className="h-px w-14 bg-[#36515A]" />
            <span className="h-2 w-2 rotate-45 bg-[#D19A54]" />
            <span className="h-px w-14 bg-[#36515A]" />
          </div>

          <div className="space-y-1">
            <p className="font-ar-display text-2xl font-bold text-[#F2E7D6]">محمد منير</p>
            <p
              className="font-en-display text-xl sm:text-2xl tracking-[0.18em] text-[#D19A54]"
              lang="en"
              dir="ltr"
            >
              1954 — 2026
            </p>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={returnToMusicArchive}
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-[#D19A54] px-7 text-sm sm:text-base font-medium text-[#0B1418] transition-colors hover:bg-[#DFA962] cursor-pointer"
            >
              <Disc3 className="h-4 w-4" strokeWidth={2} />
              <span>استمع إليه مرة أخرى</span>
              <ArrowUp className="h-4 w-4" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => selectTrack(farewellSongId, true)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#36515A] bg-[#10252C]/80 px-6 text-sm font-medium text-[#F2E7D6] transition-colors hover:border-[#D19A54]/70 hover:text-[#D19A54] cursor-pointer"
            >
              {isFarewellPlaying ? (
                <>
                  <Pause className="h-4 w-4 fill-current text-[#D19A54]" />
                  <span>إيقاف «يونس»</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current text-[#D19A54]" />
                  <span>استمع إلى «يونس»</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Clean Footer with Continuous Nubian Strip & Developed by The Software Guys */}
      <footer className="relative z-10 border-t border-[#36515A]/65 bg-[#0B1418]">
        <div className="py-3">
          <NubianPatternBorder height={24} opacity={0.68} fadeEdges={false} />
        </div>
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9DADA9]">
          <p
            lang="en"
            dir="ltr"
            className="font-en-ui text-[11px] tracking-[0.16em] text-[#9DADA9]/85"
          >
            MOHAMMED MOUNIR · 1954 — 2026
          </p>

          <a
            href="https://thesoftwareguys.tech"
            target="_blank"
            rel="noopener noreferrer"
            lang="en"
            dir="ltr"
            className="inline-flex items-center gap-1.5 text-xs text-[#C9C0B2] transition-colors hover:text-[#D19A54]"
          >
            <span>Developed by</span>
            <strong className="font-semibold text-[#D19A54] underline underline-offset-4 decoration-[#D19A54]/50 hover:decoration-[#D19A54]">
              The Software Guys
            </strong>
            <ExternalLink className="h-3 w-3 text-[#D19A54]" />
          </a>
        </div>
      </footer>
    </section>
  );
};
