import React from 'react';
import { motion } from 'framer-motion';
import { Award, Music, Pause, Play, Sparkles } from 'lucide-react';
import { CHAPTERS, LANDMARK_ALBUMS } from '../../data/chapters';
import { useGlobalAudio } from '../../audio/GlobalAudioProvider';
import { ChapterSection } from './ChapterSection';
import { NubianStarMotif } from '../nubian/NubianStarMotif';

const ARTISTIC_SIGNATURES = [
  {
    icon: Music,
    titleAr: 'هوية موسيقية عابرة للقوالب',
    bodyAr:
      'مزج فريد بين النوبة، والبوب المصري، والجاز، والريجي، والروك، مع حضور طاغٍ للإيقاع والدفوف والآلات الحية.',
  },
  {
    icon: Sparkles,
    titleAr: 'أكثر من أربعين ألبوماً',
    bodyAr:
      'امتدت مسيرته الغنائية قرابة خمسة عقود (1977–2026)، صاغ خلالها مكتبة غنائية نادرة التنوع والصدق.',
  },
  {
    icon: Award,
    titleAr: 'كيف وُلد لقب «الكينج»',
    bodyAr:
      'ارتبط به اللقب جماهيرياً بعد بطولته لمسرحية سعد الله ونوس «الملك هو الملك» عام 1988، ليصبح «الكينج» لقبه الدائم.',
  },
];

export const KingChapter: React.FC = () => {
  const { currentTrack, isPlaying, selectTrack } = useGlobalAudio();

  return (
    <ChapterSection chapter={CHAPTERS.king} surface="night" className="overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-12">
        {ARTISTIC_SIGNATURES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.titleAr}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="rounded-xl border border-[#36515A]/85 bg-[#10252C]/80 p-5 sm:p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D19A54]/40 bg-[#D19A54]/10 text-[#D19A54] mb-4">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="font-ar-display text-lg font-semibold text-[#F2E7D6]">
                {item.titleAr}
              </h3>
              <p className="mt-2 text-sm leading-[1.8] text-[#C9C0B2]">{item.bodyAr}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="mb-5">
        <h3 className="font-ar-display text-2xl sm:text-3xl font-semibold text-[#F2E7D6]">
          ألبومات فارقة
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {LANDMARK_ALBUMS.map((album, idx) => {
          const isLinkedPlaying =
            album.keyTrackId && currentTrack.id === album.keyTrackId && isPlaying;

          return (
            <motion.article
              key={`${album.year}-${album.titleAr}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
              className="flex flex-col justify-between rounded-xl border border-[#36515A]/80 bg-[#10252C]/85 p-5 transition-colors hover:border-[#D19A54]/65"
            >
              <div>
                <div
                  aria-hidden="true"
                  className="mb-4 flex items-center justify-between border-b border-[#36515A]/60 pb-3"
                >
                  <span className="font-en-ui text-lg font-semibold text-[#D19A54]">
                    {album.year}
                  </span>
                  <NubianStarMotif
                    size={20}
                    opacity={0.75}
                    spinning={Boolean(isLinkedPlaying)}
                  />
                </div>

                <h4 className="font-ar-display text-lg font-bold text-[#F2E7D6]">
                  {album.titleAr}
                </h4>
                <p className="mt-2.5 text-xs sm:text-[13px] leading-[1.8] text-[#C9C0B2]">
                  {album.noteAr}
                </p>
              </div>

              {album.keyTrackId && (
                <button
                  type="button"
                  onClick={() => selectTrack(album.keyTrackId!, true)}
                  className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    isLinkedPlaying
                      ? 'border-[#D19A54] bg-[#D19A54] text-[#0B1418]'
                      : 'border-[#36515A] bg-[#123947]/55 text-[#F2E7D6] hover:border-[#D19A54]/70 hover:text-[#D19A54]'
                  }`}
                >
                  {isLinkedPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" />
                      <span>قيد التشغيل</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>استمع من الألبوم</span>
                    </>
                  )}
                </button>
              )}
            </motion.article>
          );
        })}
      </div>
    </ChapterSection>
  );
};
