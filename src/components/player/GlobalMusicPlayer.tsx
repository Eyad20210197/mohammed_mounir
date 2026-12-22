import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Disc3,
  ListMusic,
  Loader2,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { formatAudioTime, useGlobalAudio } from '../../audio/GlobalAudioProvider';
import { NubianPatternBorder } from '../nubian/NubianPatternBorder';
import { NubianStarMotif } from '../nubian/NubianStarMotif';

const MOTIF_BG: Record<string, string> = {
  ochre: 'bg-[#D19A54]/15 border-[#D19A54]/45',
  clay: 'bg-[#B24D3E]/18 border-[#B24D3E]/45',
  palm: 'bg-[#6F8F7E]/18 border-[#6F8F7E]/45',
  nile: 'bg-[#123947] border-[#36515A]',
};

export const GlobalMusicPlayer: React.FC = () => {
  const {
    tracks,
    currentTrack,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    volume,
    isMuted,
    error,
    isQueueOpen,
    isExpanded,
    frequencyBars,
    setQueueOpen,
    setExpanded,
    selectTrack,
    togglePlayPause,
    nextTrack,
    prevTrack,
    seekTo,
    setVolume,
    toggleMute,
    clearError,
  } = useGlobalAudio();

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const scrollToArchive = () => {
    setQueueOpen(false);
    setExpanded(false);
    document.getElementById('chapter-music')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="المشغّل الموسيقي لأغاني محمد منير"
      className="fixed bottom-0 inset-x-0 z-50 w-full"
    >
      {/* Clean non-technical notice when an audio file is not yet available */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            dir="rtl"
            role="status"
            className="w-full border-t border-[#D19A54]/35 bg-[#10252C]/98 px-4 py-2.5 backdrop-blur-md"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 text-[#F2E7D6]">
                <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#D19A54]" />
                <p className="text-[#C9C0B2]">{error.messageAr}</p>
              </div>
              <button
                type="button"
                onClick={clearError}
                aria-label="إغلاق التنبيه"
                className="rounded-lg p-1.5 text-[#9DADA9] transition-colors hover:bg-[#123947] hover:text-[#F2E7D6] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Queue / Expanded Now-Playing Drawer */}
      <AnimatePresence>
        {(isQueueOpen || isExpanded) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            dir="rtl"
            className="w-full border-t border-[#36515A] bg-[#0B1418]/98 backdrop-blur-md shadow-[0_-18px_40px_rgba(0,0,0,0.55)]"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 max-h-[56vh] overflow-y-auto">
              <div className="flex items-center justify-between gap-4 border-b border-[#36515A]/70 pb-3.5 mb-4">
                <div className="flex items-center gap-3">
                  <NubianStarMotif size={24} spinning={isPlaying} />
                  <h3 className="font-ar-display text-base font-semibold text-[#F2E7D6]">
                    {isExpanded ? 'الأغنية الحالية' : 'قائمة الأغاني'}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={scrollToArchive}
                    className="rounded-lg border border-[#36515A] bg-[#10252C] px-3 py-1.5 text-xs text-[#D19A54] transition-colors hover:bg-[#123947] cursor-pointer"
                  >
                    كل الأغاني
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQueueOpen(false);
                      setExpanded(false);
                    }}
                    aria-label="إغلاق اللوحة"
                    className="rounded-lg p-1.5 text-[#9DADA9] transition-colors hover:bg-[#123947] hover:text-[#F2E7D6] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {isExpanded ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-4 flex items-center gap-4">
                    <div
                      className={`relative flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-xl border ${
                        MOTIF_BG[currentTrack.motifTone] ?? MOTIF_BG.nile
                      }`}
                    >
                      <NubianStarMotif size={52} spinning={isPlaying} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] text-[#D19A54]">
                        {currentTrack.albumAr
                          ? `${currentTrack.albumAr}${currentTrack.year ? ` · ${currentTrack.year}` : ''}`
                          : 'محمد منير'}
                      </span>
                      <h4 className="font-ar-display text-xl font-bold text-[#F2E7D6] truncate">
                        {currentTrack.titleAr}
                      </h4>
                    </div>
                  </div>

                  <div className="md:col-span-5 space-y-2">
                    <p className="text-sm leading-relaxed text-[#C9C0B2]">
                      {currentTrack.contextAr}
                    </p>
                    {(currentTrack.lyricistAr || currentTrack.composerAr) && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#9DADA9]">
                        {currentTrack.lyricistAr && <span>كلمات: {currentTrack.lyricistAr}</span>}
                        {currentTrack.composerAr && <span>ألحان: {currentTrack.composerAr}</span>}
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-3 flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-full items-end justify-center gap-1 rounded-xl border border-[#36515A]/60 bg-[#10252C]/70 px-3 py-2"
                    >
                      {frequencyBars.map((level, idx) => (
                        <span
                          key={idx}
                          className="w-1.5 rounded-full bg-[#D19A54] transition-[height] duration-75"
                          style={{
                            height: `${Math.max(12, Math.round(level * 100))}%`,
                            opacity: isPlaying ? 0.9 : 0.25,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {tracks.map((track, idx) => {
                    const active = track.id === currentTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => selectTrack(track.id, true)}
                        className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-right transition-colors cursor-pointer ${
                          active
                            ? 'border-[#D19A54]/70 bg-[#123947]/80 text-[#F2E7D6]'
                            : 'border-[#36515A]/50 bg-[#10252C]/55 text-[#C9C0B2] hover:border-[#36515A] hover:bg-[#123947]/45'
                        }`}
                      >
                        <span className="font-en-ui text-[11px] w-5 text-center text-[#9DADA9] shrink-0">
                          {active && isPlaying ? (
                            <Music2 className="h-3.5 w-3.5 text-[#D19A54] mx-auto" />
                          ) : (
                            String(idx + 1).padStart(2, '0')
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#F2E7D6]">
                            {track.titleAr}
                          </p>
                          <p className="truncate text-[11px] text-[#9DADA9]">
                            {track.albumAr ?? 'محمد منير'}
                            {track.year ? ` · ${track.year}` : ''}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Full-Width Persistent Nubian Music Bar */}
      <div className="relative w-full border-t border-[#36515A]/90 bg-[#0B1418]/97 backdrop-blur-md">
        <div className="w-full overflow-hidden border-b border-[#123947]/80">
          <NubianPatternBorder height={15} opacity={0.62} fadeEdges={false} />
        </div>

        {/* Mobile Full-Width Thin Progress Track */}
        <div className="relative h-1 w-full bg-[#123947] md:hidden">
          <div
            className="h-full bg-[#D19A54] transition-[width] duration-150"
            style={{ width: `${progressPercent}%` }}
          />
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={currentTime}
            disabled={!duration}
            onChange={(e) => seekTo(Number(e.target.value))}
            aria-label="موضع التشغيل"
            className="absolute inset-0 h-4 -top-1.5 w-full opacity-0 cursor-pointer disabled:cursor-default"
          />
        </div>

        {/* DESKTOP LAYOUT */}
        <div
          dir="ltr"
          className="hidden md:grid grid-cols-[minmax(220px,1fr)_minmax(340px,1.55fr)_minmax(220px,1fr)] items-center gap-4 px-5 lg:px-8 h-[76px] w-full"
        >
          {/* LEFT: Current Song Artwork, Title & Artist */}
          <div className="flex items-center gap-3.5 min-w-0">
            <button
              type="button"
              onClick={() => {
                setQueueOpen(false);
                setExpanded(!isExpanded);
              }}
              aria-label="تفاصيل الأغنية الحالية"
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors hover:border-[#D19A54] cursor-pointer ${
                MOTIF_BG[currentTrack.motifTone] ?? MOTIF_BG.nile
              }`}
            >
              <NubianStarMotif size={30} spinning={isPlaying} />
            </button>

            <div dir="rtl" className="min-w-0 text-right flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-ar-display text-sm font-semibold text-[#F2E7D6]">
                  {currentTrack.titleAr}
                </p>
                {isPlaying && (
                  <span aria-hidden="true" className="flex items-end gap-[2px] h-3 shrink-0">
                    {frequencyBars.slice(0, 4).map((lvl, i) => (
                      <span
                        key={i}
                        className="w-[2px] rounded-full bg-[#D19A54]"
                        style={{ height: `${Math.max(25, Math.round(lvl * 100))}%` }}
                      />
                    ))}
                  </span>
                )}
              </div>
              <p className="truncate text-xs text-[#9DADA9]">
                {currentTrack.artistAr}
                {currentTrack.albumAr ? ` · ${currentTrack.albumAr}` : ''}
                {currentTrack.year ? ` (${currentTrack.year})` : ''}
              </p>
            </div>
          </div>

          {/* CENTER: Prev / Custom Play-Pause / Next + Progress Bar */}
          <div className="flex flex-col items-center justify-center gap-1.5 w-full max-w-xl mx-auto">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={prevTrack}
                aria-label="الأغنية السابقة"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#C9C0B2] transition-colors hover:bg-[#123947] hover:text-[#F2E7D6] cursor-pointer"
              >
                <SkipBack className="h-4 w-4" strokeWidth={1.9} />
              </button>

              <button
                type="button"
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
                className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-[#D19A54] text-[#0B1418] transition-all duration-200 hover:bg-[#DFA962] active:scale-95 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-full border border-[#D19A54]/35 transition-opacity group-hover:border-[#D19A54]/70"
                />
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2.1} />
                ) : isPlaying ? (
                  <Pause className="h-5 w-5 fill-current" strokeWidth={1.8} />
                ) : (
                  <Play className="h-5 w-5 fill-current translate-x-[1px]" strokeWidth={1.8} />
                )}
              </button>

              <button
                type="button"
                onClick={nextTrack}
                aria-label="الأغنية التالية"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#C9C0B2] transition-colors hover:bg-[#123947] hover:text-[#F2E7D6] cursor-pointer"
              >
                <SkipForward className="h-4 w-4" strokeWidth={1.9} />
              </button>
            </div>

            <div className="flex items-center gap-3 w-full">
              <span className="font-en-ui w-9 text-right text-[11px] tabular-nums text-[#9DADA9]">
                {formatAudioTime(currentTime)}
              </span>

              <div className="relative flex-1 flex items-center h-4">
                <div className="h-[3px] w-full rounded-full bg-[#123947] overflow-hidden">
                  <div
                    className="h-full bg-[#D19A54] transition-[width] duration-100"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={currentTime}
                  disabled={!duration}
                  onChange={(e) => seekTo(Number(e.target.value))}
                  aria-label="شريط تقدم الأغنية"
                  className="mounir-slider absolute inset-0 w-full h-full disabled:cursor-default"
                />
              </div>

              <span className="font-en-ui w-9 text-left text-[11px] tabular-nums text-[#9DADA9]">
                {duration > 0 ? formatAudioTime(duration) : '--:--'}
              </span>
            </div>
          </div>

          {/* RIGHT: Volume, Queue, Archive Shortcut, Expand */}
          <div className="flex items-center justify-end gap-2 lg:gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted || volume === 0 ? 'إلغاء كتم الصوت' : 'كتم الصوت'}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#C9C0B2] transition-colors hover:bg-[#123947] hover:text-[#F2E7D6] cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4 text-[#B24D3E]" strokeWidth={1.9} />
                ) : (
                  <Volume2 className="h-4 w-4" strokeWidth={1.9} />
                )}
              </button>
              <div className="relative hidden lg:flex w-20 items-center h-4">
                <div className="h-[3px] w-full rounded-full bg-[#123947] overflow-hidden">
                  <div
                    className="h-full bg-[#D19A54]"
                    style={{ width: `${Math.round((isMuted ? 0 : volume) * 100)}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="مستوى الصوت"
                  className="mounir-slider absolute inset-0 w-full h-full"
                />
              </div>
            </div>

            <div className="h-5 w-px bg-[#36515A]/70" aria-hidden="true" />

            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setQueueOpen(!isQueueOpen);
              }}
              aria-expanded={isQueueOpen}
              aria-label="قائمة الأغاني"
              className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs transition-colors cursor-pointer ${
                isQueueOpen
                  ? 'bg-[#123947] text-[#D19A54]'
                  : 'text-[#C9C0B2] hover:bg-[#123947] hover:text-[#F2E7D6]'
              }`}
            >
              <ListMusic className="h-4 w-4" strokeWidth={1.85} />
              <span dir="rtl" className="hidden xl:inline">
                القائمة
              </span>
            </button>

            <button
              type="button"
              onClick={scrollToArchive}
              aria-label="الانتقال إلى الأغاني"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#C9C0B2] transition-colors hover:bg-[#123947] hover:text-[#D19A54] cursor-pointer"
            >
              <Disc3 className="h-4 w-4" strokeWidth={1.85} />
            </button>

            <button
              type="button"
              onClick={() => {
                setQueueOpen(false);
                setExpanded(!isExpanded);
              }}
              aria-expanded={isExpanded}
              aria-label={isExpanded ? 'تصغير المشغّل' : 'توسيع المشغّل'}
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                isExpanded
                  ? 'bg-[#123947] text-[#D19A54]'
                  : 'text-[#C9C0B2] hover:bg-[#123947] hover:text-[#F2E7D6]'
              }`}
            >
              {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* MOBILE FULL-WIDTH COMPACT LAYOUT */}
        <div
          dir="rtl"
          className="flex md:hidden items-center justify-between gap-3 px-3.5 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))]"
        >
          <button
            type="button"
            onClick={() => {
              setQueueOpen(false);
              setExpanded(!isExpanded);
            }}
            className="flex items-center gap-2.5 min-w-0 flex-1 text-right cursor-pointer"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                MOTIF_BG[currentTrack.motifTone] ?? MOTIF_BG.nile
              }`}
            >
              <NubianStarMotif size={24} spinning={isPlaying} />
            </div>
            <div className="min-w-0">
              <p className="truncate font-ar-display text-sm font-semibold text-[#F2E7D6]">
                {currentTrack.titleAr}
              </p>
              <p className="truncate text-[11px] text-[#9DADA9]">
                {currentTrack.artistAr}
                {duration > 0
                  ? ` · ${formatAudioTime(currentTime)} / ${formatAudioTime(duration)}`
                  : ''}
              </p>
            </div>
          </button>

          <div dir="ltr" className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={prevTrack}
              aria-label="الأغنية السابقة"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#C9C0B2] active:bg-[#123947] cursor-pointer"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D19A54] text-[#0B1418] active:scale-95 cursor-pointer"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="h-5 w-5 fill-current translate-x-[1px]" />
              )}
            </button>
            <button
              type="button"
              onClick={nextTrack}
              aria-label="الأغنية التالية"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#C9C0B2] active:bg-[#123947] cursor-pointer"
            >
              <SkipForward className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setQueueOpen(!isQueueOpen);
              }}
              aria-label="قائمة الأغاني"
              className={`flex h-10 w-10 items-center justify-center rounded-full cursor-pointer ${
                isQueueOpen ? 'text-[#D19A54] bg-[#123947]' : 'text-[#C9C0B2]'
              }`}
            >
              <ListMusic className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
