import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Pause, Play } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import { TIMELINE_EVENTS } from '../../data/timeline';
import { useGlobalAudio } from '../../audio/GlobalAudioProvider';
import { ChapterSection } from './ChapterSection';

gsap.registerPlugin(ScrollTrigger);

export const Timeline: React.FC = () => {
  const { tracks, currentTrack, isPlaying, selectTrack } = useGlobalAudio();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.timeline-milestone-card').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterSection chapter={CHAPTERS.journey} surface="night">
      {/* Cairo & Nile at Night — compact viewport-friendly transition */}
      <figure className="mx-auto mb-10 max-w-3xl overflow-hidden rounded-xl border border-[#36515A]/80 bg-[#10252C]">
        <div className="h-48 sm:h-60 lg:h-[270px] w-full overflow-hidden">
          <img
            src="/images/country/cairo-nile.jpg"
            alt="أضواء القاهرة فوق نهر النيل ليلاً"
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="border-t border-[#36515A]/60 px-4 py-2.5 text-xs text-[#C9C0B2]">
          القاهرة على ضفاف النيل — المدينة التي استقبلت حلمه الموسيقي في السبعينيات
        </figcaption>
      </figure>

      {/* Founding Creative Trio */}
      <div className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-[#36515A]/80 bg-[#10252C]/75 p-5">
          <p className="text-xs font-medium text-[#D19A54]">الأب الروحي والملحن</p>
          <h3 className="mt-1 font-ar-display text-lg font-semibold text-[#F2E7D6]">أحمد منيب</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#C9C0B2]">
            الموسيقار النوبي الذي اكتشف طاقة صوت منير ومنحه ألحاناً جمعت أصالة الجنوب بقالب غنائي
            عصري.
          </p>
        </div>

        <div className="rounded-xl border border-[#36515A]/80 bg-[#10252C]/75 p-5">
          <p className="text-xs font-medium text-[#D19A54]">شاعر الحكاية الأولى</p>
          <h3 className="mt-1 font-ar-display text-lg font-semibold text-[#F2E7D6]">
            عبد الرحيم منصور
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#C9C0B2]">
            كتب بكلماته الصادقة ملامح عالم منير الأول في «علموني عينيكي» و«شجر الليمون» و«حدوتة
            مصرية».
          </p>
        </div>

        <div className="rounded-xl border border-[#36515A]/80 bg-[#10252C]/75 p-5">
          <p className="text-xs font-medium text-[#D19A54]">رائد التوزيع المعاصر</p>
          <h3 className="mt-1 font-ar-display text-lg font-semibold text-[#F2E7D6]">هاني شنودة</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#C9C0B2]">
            مؤسس فرقة «المصريين» الذي فتح أفق التوزيع الحديث أمام صوت منير منذ ألبومه الأول عام
            1977.
          </p>
        </div>
      </div>

      {/* Clean Scroll-Linked Chronological Timeline */}
      <div ref={containerRef} className="relative pr-6 sm:pr-10">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 right-2 sm:right-3.5 w-[2px] bg-[#36515A]/55"
        />
        <div
          ref={progressLineRef}
          aria-hidden="true"
          style={{ transformOrigin: 'top center' }}
          className="absolute top-2 bottom-2 right-2 sm:right-3.5 w-[2px] bg-[#D19A54]"
        />

        <ol className="space-y-5 sm:space-y-7">
          {TIMELINE_EVENTS.map((event) => {
            const linkedTrack = event.songId
              ? tracks.find((t) => t.id === event.songId)
              : undefined;
            const isTrackPlaying = linkedTrack && currentTrack.id === linkedTrack.id && isPlaying;

            return (
              <li
                key={`${event.year}-${event.titleAr}`}
                className="timeline-milestone-card relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-[22px] sm:-right-[33px] top-6 h-3.5 w-3.5 rotate-45 border-2 border-[#D19A54] bg-[#0B1418]"
                />

                <article className="rounded-xl border border-[#36515A]/80 bg-[#10252C]/75 p-5 sm:p-6 transition-colors hover:border-[#D19A54]/55">
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="font-en-ui rounded-lg bg-[#D19A54]/15 border border-[#D19A54]/40 px-3 py-1 text-sm font-semibold text-[#D19A54]">
                      {event.year}
                    </span>
                    {event.exactDateAr && (
                      <span className="text-xs text-[#C9C0B2]">{event.exactDateAr}</span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs text-[#9DADA9]">
                      <MapPin className="h-3.5 w-3.5 text-[#6F8F7E]" />
                      {event.locationAr}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="space-y-1.5 max-w-3xl">
                      <h3 className="font-ar-display text-lg sm:text-xl font-semibold text-[#F2E7D6]">
                        {event.titleAr}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-[1.85] text-[#C9C0B2]">
                        {event.descriptionAr}
                      </p>
                    </div>

                    {linkedTrack && (
                      <button
                        type="button"
                        onClick={() => selectTrack(linkedTrack.id, true)}
                        className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          isTrackPlaying
                            ? 'border-[#D19A54] bg-[#D19A54] text-[#0B1418]'
                            : 'border-[#36515A] bg-[#123947]/60 text-[#F2E7D6] hover:border-[#D19A54]/70 hover:text-[#D19A54]'
                        }`}
                      >
                        {isTrackPlaying ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Play className="h-3.5 w-3.5 fill-current" />
                        )}
                        <span>{linkedTrack.titleAr}</span>
                      </button>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </ChapterSection>
  );
};
