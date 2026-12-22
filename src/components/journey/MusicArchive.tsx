import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import { SONG_COLLECTIONS, SongCollectionId } from '../../data/songs';
import { useGlobalAudio } from '../../audio/GlobalAudioProvider';
import { ChapterSection } from './ChapterSection';
import { SongCard } from './SongCard';
import { NubianPatternBorder } from '../nubian/NubianPatternBorder';

export const MusicArchive: React.FC = () => {
  const { tracks } = useGlobalAudio();
  const [selectedCollection, setSelectedCollection] = useState<SongCollectionId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tracks.filter((track) => {
      const matchesCollection =
        selectedCollection === 'all' || track.collections.includes(selectedCollection);
      if (!matchesCollection) return false;
      if (!q) return true;
      return (
        track.titleAr.toLowerCase().includes(q) ||
        track.titleEn.toLowerCase().includes(q) ||
        (track.albumAr && track.albumAr.toLowerCase().includes(q)) ||
        (track.lyricistAr && track.lyricistAr.toLowerCase().includes(q)) ||
        (track.composerAr && track.composerAr.toLowerCase().includes(q)) ||
        (track.year && String(track.year).includes(q))
      );
    });
  }, [tracks, selectedCollection, searchQuery]);

  return (
    <div className="relative bg-[#10252C]/50">
      <div className="border-y border-[#36515A]/60 bg-[#0B1418] py-3">
        <NubianPatternBorder height={30} opacity={0.8} />
      </div>

      <ChapterSection chapter={CHAPTERS.music} surface="subtle">
        {/* Search & Collection Filter Bar */}
        <div className="mb-8 space-y-4">
          <div className="max-w-xl">
            <label
              htmlFor="music-archive-search"
              className="block text-xs font-medium text-[#C9C0B2] mb-2"
            >
              ابحث في الأغاني
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9DADA9]"
              />
              <input
                id="music-archive-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="اسم الأغنية، الألبوم، الشاعر، أو السنة..."
                className="w-full rounded-xl border border-[#36515A] bg-[#0B1418] py-3 pr-10 pl-10 text-sm text-[#F2E7D6] placeholder:text-[#9DADA9]/80 transition-colors focus:border-[#D19A54] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="مسح البحث"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#9DADA9] hover:text-[#F2E7D6] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* 6 Curated Collections Filter Chips */}
          <div
            role="tablist"
            aria-label="تصنيفات الأغاني"
            className="flex flex-wrap items-center gap-2"
          >
            {SONG_COLLECTIONS.map((col) => {
              const active = selectedCollection === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCollection(col.id)}
                  className={`rounded-full border px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-[#D19A54] bg-[#D19A54] text-[#0B1418]'
                      : 'border-[#36515A] bg-[#123947]/50 text-[#F2E7D6] hover:border-[#D19A54]/60 hover:bg-[#123947]'
                  }`}
                >
                  {col.labelAr}
                </button>
              );
            })}
          </div>
        </div>

        {/* Song Cards Grid */}
        {filteredTracks.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {filteredTracks.map((track, idx) => (
              <SongCard key={track.id} track={track} index={idx} />
            ))}
          </motion.div>
        ) : (
          <div className="rounded-xl border border-[#36515A] bg-[#0B1418]/75 p-10 text-center">
            <p className="font-ar-display text-lg text-[#F2E7D6]">
              لا توجد أغنية مطابقة لبحثك
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCollection('all');
              }}
              className="mt-4 rounded-lg border border-[#D19A54]/60 px-4 py-2 text-xs text-[#D19A54] hover:bg-[#123947] cursor-pointer"
            >
              عرض كل الأغاني
            </button>
          </div>
        )}
      </ChapterSection>
    </div>
  );
};
