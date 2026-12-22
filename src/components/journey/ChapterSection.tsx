import React from 'react';
import { motion } from 'framer-motion';
import { Disc3, Pause, Play } from 'lucide-react';
import { ChapterMeta } from '../../data/chapters';
import { useGlobalAudio } from '../../audio/GlobalAudioProvider';
import { NubianStarMotif } from '../nubian/NubianStarMotif';

interface ChapterSectionProps {
  chapter: ChapterMeta;
  surface?: 'night' | 'surface' | 'subtle';
  children: React.ReactNode;
  className?: string;
}

export const ChapterSection: React.FC<ChapterSectionProps> = ({
  chapter,
  surface = 'night',
  children,
  className = '',
}) => {
  const bgClass =
    surface === 'surface'
      ? 'bg-[#123947]/35'
      : surface === 'subtle'
      ? 'bg-[#10252C]/65'
      : 'bg-[#0B1418]';

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-heading`}
      className={`relative w-full scroll-mt-20 py-20 sm:py-24 lg:py-28 ${bgClass} ${className}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mb-12 sm:mb-16 max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-en-ui text-xs font-semibold tracking-[0.22em] text-[#D19A54]">
              CHAPTER {chapter.number}
            </span>
            <span className="h-px w-10 bg-[#D19A54]/60" aria-hidden="true" />
            <span
              lang="en"
              dir="ltr"
              className="font-en-ui text-[11px] uppercase tracking-[0.22em] text-[#9DADA9]"
            >
              {chapter.titleEn}
            </span>
          </div>

          <div className="flex items-center gap-3.5">
            <h2
              id={`${chapter.id}-heading`}
              className="font-ar-display text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.2] text-[#F2E7D6]"
            >
              {chapter.titleAr}
            </h2>
            <NubianStarMotif size={24} opacity={0.85} className="shrink-0 hidden sm:block" />
          </div>

          <p className="mt-4 text-base sm:text-lg leading-[1.8] text-[#C9C0B2]">
            {chapter.subtitleAr}
          </p>
        </motion.header>

        {children}

        {/* Optional Contextual Listening Recommendation (never auto-interrupts user playback) */}
        {chapter.recommendedSongId && (
          <ChapterSongPrompt
            songId={chapter.recommendedSongId}
            noteAr={chapter.recommendationNoteAr}
          />
        )}
      </div>
    </section>
  );
};

interface ChapterSongPromptProps {
  songId: string;
  noteAr?: string;
}

export const ChapterSongPrompt: React.FC<ChapterSongPromptProps> = ({ songId, noteAr }) => {
  const { tracks, currentTrack, isPlaying, selectTrack } = useGlobalAudio();
  const track = tracks.find((t) => t.id === songId);
  if (!track) return null;

  const isThisPlaying = currentTrack.id === track.id && isPlaying;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="mt-12 sm:mt-14 rounded-xl border border-[#36515A]/80 bg-[#10252C]/85 px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
    >
      <div className="flex items-start sm:items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D19A54]/35 bg-[#123947]/70 text-[#D19A54]">
          <Disc3 className={`h-5 w-5 ${isThisPlaying ? 'animate-star-spin' : ''}`} strokeWidth={1.75} />
        </div>
        <div>
          <p className="text-[11px] font-medium text-[#D19A54]">استمع مع هذا الفصل</p>
          <p className="mt-0.5 text-sm sm:text-base font-medium text-[#F2E7D6]">
            {noteAr ?? `${track.titleAr} — ${track.albumAr ?? 'محمد منير'}`}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => selectTrack(track.id, true)}
        className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
          isThisPlaying
            ? 'bg-[#123947] border border-[#D19A54] text-[#D19A54]'
            : 'bg-[#D19A54] text-[#0B1418] hover:bg-[#DFA962]'
        }`}
      >
        {isThisPlaying ? (
          <>
            <Pause className="h-4 w-4 fill-current" />
            <span>قيد الاستماع الآن</span>
          </>
        ) : (
          <>
            <Play className="h-4 w-4 fill-current" />
            <span>تشغيل «{track.titleAr}»</span>
          </>
        )}
      </button>
    </motion.div>
  );
};
