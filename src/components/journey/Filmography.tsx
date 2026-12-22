import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, ExternalLink, Film, Pause, Play, Theater, Tv } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import {
  FILMOGRAPHY_ARCHIVE,
  SCREEN_CATEGORIES,
  ScreenCategory,
  ScreenWork,
} from '../../data/filmography';
import { useGlobalAudio } from '../../audio/GlobalAudioProvider';
import { ChapterSection } from './ChapterSection';

const CATEGORY_ICON: Record<ScreenWork['category'], React.FC<{ className?: string }>> = {
  cinema: Film,
  television: Tv,
  theater: Theater,
};

export const Filmography: React.FC = () => {
  const { currentTrack, isPlaying, selectTrack } = useGlobalAudio();
  const [category, setCategory] = useState<ScreenCategory>('all');

  const featuredWorks = useMemo(() => FILMOGRAPHY_ARCHIVE.filter((w) => w.featured), []);

  const filteredWorks = useMemo(
    () =>
      category === 'all'
        ? FILMOGRAPHY_ARCHIVE
        : FILMOGRAPHY_ARCHIVE.filter((w) => w.category === category),
    [category]
  );

  return (
    <ChapterSection chapter={CHAPTERS.cinema} surface="night">
      {/* Featured Cinema & Stage Milestones */}
      <div className="mb-10 sm:mb-12 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        {featuredWorks.map((work, idx) => {
          const Icon = CATEGORY_ICON[work.category];
          const isLinkedPlaying =
            work.relatedSongId && currentTrack.id === work.relatedSongId && isPlaying;

          return (
            <motion.article
              key={work.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-[#D19A54]/40 bg-[#10252C]/90 p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#36515A]/65 pb-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D19A54]">
                    <Icon className="h-4 w-4" />
                    {work.categoryLabelAr}
                  </span>
                  <span className="font-en-ui text-base font-semibold text-[#F2E7D6]">
                    {work.year}
                  </span>
                </div>

                <h3 className="font-ar-display text-2xl font-bold text-[#F2E7D6]">
                  {work.titleAr}
                </h3>

                <dl className="mt-3 space-y-1 text-xs text-[#C9C0B2]">
                  {work.directorAr && (
                    <div>
                      <dt className="inline text-[#9DADA9]">إخراج: </dt>
                      <dd className="inline font-medium text-[#F2E7D6]">{work.directorAr}</dd>
                    </div>
                  )}
                  {work.writerAr && (
                    <div>
                      <dt className="inline text-[#9DADA9]">تأليف: </dt>
                      <dd className="inline font-medium text-[#F2E7D6]">{work.writerAr}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="inline text-[#9DADA9]">الدور: </dt>
                    <dd className="inline text-[#D19A54]">{work.roleAr}</dd>
                  </div>
                </dl>

                <p className="mt-3.5 text-sm leading-[1.85] text-[#C9C0B2]">{work.descriptionAr}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={work.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#D19A54] px-3.5 py-2.5 text-xs font-medium text-[#0B1418] transition-colors hover:bg-[#DFA962]"
                >
                  <span>{work.youtubeLabelAr}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                </a>

                {work.relatedSongId && (
                  <button
                    type="button"
                    onClick={() => selectTrack(work.relatedSongId!, true)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                      isLinkedPlaying
                        ? 'border-[#D19A54] bg-[#123947] text-[#D19A54]'
                        : 'border-[#36515A] bg-[#123947]/65 text-[#F2E7D6] hover:border-[#D19A54]/70 hover:text-[#D19A54]'
                    }`}
                  >
                    {isLinkedPlaying ? (
                      <Pause className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Play className="h-3.5 w-3.5 fill-current" />
                    )}
                    <span>الأغنية</span>
                  </button>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Complete Works List with Category Filter & Direct YouTube Watch Links */}
      <div className="rounded-xl border border-[#36515A]/80 bg-[#10252C]/60 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#36515A]/75 bg-[#123947]/45 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Clapperboard className="h-5 w-5 text-[#D19A54]" strokeWidth={1.75} />
            <h3 className="font-ar-display text-base sm:text-lg font-semibold text-[#F2E7D6]">
              الأفلام والمسلسلات والمسرحيات
            </h3>
          </div>

          <div role="tablist" aria-label="تصفية الأعمال" className="flex flex-wrap gap-1.5">
            {SCREEN_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D19A54] text-[#0B1418]'
                      : 'bg-[#0B1418]/70 text-[#C9C0B2] border border-[#36515A] hover:text-[#F2E7D6]'
                  }`}
                >
                  {cat.labelAr}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="divide-y divide-[#36515A]/55">
          {filteredWorks.map((work) => {
            const isLinkedPlaying =
              work.relatedSongId && currentTrack.id === work.relatedSongId && isPlaying;
            return (
              <li
                key={work.id}
                className="px-4 py-5 sm:px-6 transition-colors hover:bg-[#123947]/30 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-start md:items-center"
              >
                <div className="md:col-span-2 flex items-center gap-3">
                  <span className="font-en-ui text-base font-semibold text-[#D19A54] w-12">
                    {work.year}
                  </span>
                  <span className="rounded-full border border-[#36515A] bg-[#0B1418]/75 px-2.5 py-0.5 text-[11px] text-[#C9C0B2]">
                    {work.categoryLabelAr}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <h4 className="font-ar-display text-base sm:text-lg font-semibold text-[#F2E7D6]">
                    {work.titleAr}
                  </h4>
                  {work.directorAr && (
                    <p className="text-xs text-[#9DADA9] mt-0.5">إخراج: {work.directorAr}</p>
                  )}
                </div>

                <div className="md:col-span-4">
                  <p className="text-xs font-medium text-[#D19A54] mb-1">{work.roleAr}</p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#C9C0B2]">
                    {work.descriptionAr}
                  </p>
                </div>

                <div className="md:col-span-3 flex flex-wrap items-center md:justify-end gap-2 pt-1 md:pt-0">
                  <a
                    href={work.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D19A54]/60 bg-[#D19A54]/12 px-3 py-1.5 text-xs font-medium text-[#D19A54] transition-colors hover:bg-[#D19A54] hover:text-[#0B1418]"
                  >
                    <span>شاهد على يوتيوب</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  {work.relatedSongId && (
                    <button
                      type="button"
                      onClick={() => selectTrack(work.relatedSongId!, true)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                        isLinkedPlaying
                          ? 'border-[#D19A54] bg-[#D19A54] text-[#0B1418]'
                          : 'border-[#36515A] text-[#F2E7D6] hover:border-[#D19A54] hover:text-[#D19A54]'
                      }`}
                    >
                      {isLinkedPlaying ? (
                        <Pause className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current" />
                      )}
                      <span>استمع</span>
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </ChapterSection>
  );
};
