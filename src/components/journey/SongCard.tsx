import React from 'react';
import { Pause, Play } from 'lucide-react';
import { SONG_COLLECTIONS, SongTrack } from '../../data/songs';
import { useGlobalAudio } from '../../audio/GlobalAudioProvider';
import { NubianStarMotif } from '../nubian/NubianStarMotif';

interface SongCardProps {
  track: SongTrack;
  index: number;
}

const TONE_STYLES: Record<SongTrack['motifTone'], { badge: string; box: string }> = {
  ochre: {
    badge: 'bg-[#D19A54]/15 text-[#D19A54] border-[#D19A54]/35',
    box: 'bg-[#D19A54]/10 border-[#D19A54]/35',
  },
  clay: {
    badge: 'bg-[#B24D3E]/18 text-[#F2E7D6] border-[#B24D3E]/45',
    box: 'bg-[#B24D3E]/14 border-[#B24D3E]/40',
  },
  palm: {
    badge: 'bg-[#6F8F7E]/18 text-[#F2E7D6] border-[#6F8F7E]/45',
    box: 'bg-[#6F8F7E]/14 border-[#6F8F7E]/40',
  },
  nile: {
    badge: 'bg-[#123947] text-[#C9C0B2] border-[#36515A]',
    box: 'bg-[#123947]/80 border-[#36515A]',
  },
};

export const SongCard: React.FC<SongCardProps> = ({ track, index }) => {
  const { currentTrack, isPlaying, selectTrack } = useGlobalAudio();
  const isActive = currentTrack.id === track.id;
  const isThisPlaying = isActive && isPlaying;
  const tone = TONE_STYLES[track.motifTone];

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-xl border p-5 transition-colors duration-200 ${
        isActive
          ? 'border-[#D19A54] bg-[#123947]/65'
          : 'border-[#36515A]/80 bg-[#10252C]/80 hover:border-[#D19A54]/55'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${tone.box}`}
            >
              <NubianStarMotif size={28} spinning={isThisPlaying} opacity={isActive ? 1 : 0.8} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-en-ui text-[11px] text-[#9DADA9]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {track.year && (
                  <span className="font-en-ui text-xs font-medium text-[#D19A54]">
                    {track.year}
                  </span>
                )}
              </div>

              <h3 className="mt-0.5 font-ar-display text-lg font-bold text-[#F2E7D6] leading-snug">
                {track.titleAr}
              </h3>

              {track.albumAr && (
                <p className="text-xs text-[#9DADA9] mt-0.5">{track.albumAr}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => selectTrack(track.id, true)}
            aria-label={isThisPlaying ? `إيقاف ${track.titleAr}` : `تشغيل ${track.titleAr}`}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
              isThisPlaying
                ? 'bg-[#D19A54] text-[#0B1418]'
                : isActive
                ? 'bg-[#D19A54]/90 text-[#0B1418] hover:bg-[#DFA962]'
                : 'border border-[#36515A] bg-[#0B1418]/80 text-[#F2E7D6] hover:border-[#D19A54] hover:text-[#D19A54]'
            }`}
          >
            {isThisPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current translate-x-[-1px]" />
            )}
          </button>
        </div>

        <p className="mt-4 text-sm leading-[1.8] text-[#C9C0B2]">{track.contextAr}</p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#36515A]/55 space-y-3">
        {(track.lyricistAr || track.composerAr) && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#9DADA9]">
            {track.lyricistAr && (
              <span>
                كلمات: <strong className="font-medium text-[#C9C0B2]">{track.lyricistAr}</strong>
              </span>
            )}
            {track.composerAr && (
              <span>
                ألحان: <strong className="font-medium text-[#C9C0B2]">{track.composerAr}</strong>
              </span>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {track.collections.slice(0, 2).map((colId) => {
            const col = SONG_COLLECTIONS.find((c) => c.id === colId);
            if (!col) return null;
            return (
              <span
                key={colId}
                className={`rounded-full border px-2.5 py-0.5 text-[11px] ${tone.badge}`}
              >
                {col.labelAr}
              </span>
            );
          })}
        </div>
      </div>
    </article>
  );
};
