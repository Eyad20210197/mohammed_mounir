import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CHAPTERS } from '../../data/chapters';
import { ChapterSection } from './ChapterSection';
import { NubianDoorway } from '../nubian/NubianDoorway';
import { NubianPalmTree } from '../nubian/NubianPalmTree';
import { NileWaves } from '../nubian/NileWaves';
import { NubianPatternBorder } from '../nubian/NubianPatternBorder';
import { NubianStarMotif } from '../nubian/NubianStarMotif';

const NUBIAN_THEMES = [
  {
    titleAr: 'البيت والعمارة النوبية',
    bodyAr:
      'قباب طينية وأقواس بيضاء ونقوش هندسية تمنح البيت ظلّاً ومهابة، وتجعل من كل بابٍ مدخلاً للضيافة والذاكرة.',
  },
  {
    titleAr: 'اللغة والإيقاع',
    bodyAr:
      'لغة نوبية عريقة وموسيقى تتنفس بالدف والكف والطمبورة؛ ذاكرة حية صانت روح المكان عبر الأجيال.',
  },
  {
    titleAr: 'السد العالي والتهجير',
    bodyAr:
      'مع إنشاء السد العالي وتكوّن بحيرة ناصر في الستينيات، غُمرت القرى النوبية القديمة وانتقل الأهالي إلى مناطق التهجير؛ فصار الحنين إلى الأرض القديمة جزءاً عميقاً من أغنية منير ووجدانه.',
  },
];

export const LandChapter: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Ensure silent autoplay starts reliably across mobile & desktop browsers
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback silently to poster image if browser restricts autoplay
      });
    }
  }, []);

  return (
    <div className="relative bg-[#10252C]/55">
      <div className="border-y border-[#36515A]/60 bg-[#0B1418] py-3">
        <NubianPatternBorder height={34} opacity={0.85} />
      </div>

      <ChapterSection chapter={CHAPTERS.land} surface="subtle" className="overflow-hidden">
        {/* Silent Always-Playing Ambient Egypt / Nile Water Video — sized cleanly to fit in full view */}
        <div className="mx-auto mb-10 sm:mb-12 w-full max-w-3xl overflow-hidden rounded-xl border border-[#36515A]/80 bg-[#0B1418]">
          <div className="aspect-video max-h-[340px] sm:max-h-[360px] w-full overflow-hidden">
            <video
              ref={videoRef}
              src="/media/egypt-water-sails.webm"
              poster="/images/country/nile-aswan.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              controls={false}
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
              tabIndex={-1}
              aria-hidden="true"
              className="block h-full w-full object-cover pointer-events-none select-none"
            />
          </div>
        </div>

        {/* Nubian Doorway + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Nubian Doorway Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 -top-6 w-32 sm:w-40 opacity-45"
            >
              <NubianPalmTree opacity={0.7} />
            </div>

            <NubianDoorway>
              <div className="flex flex-col items-center gap-4">
                <NubianStarMotif size={52} />
                <p className="font-ar-display text-xl sm:text-2xl font-bold leading-snug text-[#F2E7D6]">
                  لم تكن النوبة مكاناً نغادره
                </p>
                <p className="text-sm leading-relaxed text-[#C9C0B2] max-w-xs">
                  بل كانت بيتاً نحمله في الصوت، وإيقاعاً يرافق الخطى مهما ابتعدت المسافات عن ضفاف
                  أسوان.
                </p>
              </div>
            </NubianDoorway>
          </motion.div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="text-lg leading-[1.9] text-[#F2E7D6] max-w-2xl"
            >
              على امتداد النيل في أقصى جنوب مصر، نشأت حضارة نوبية لها عمارتها ولغتها وموسيقاها
              الخاصة. ومن قلب ذاكرة قراها المغمورة خرجت نبرة محمد منير التي تجمع بين الشجن والبهجة
              في آنٍ واحد.
            </motion.p>

            <div className="grid grid-cols-1 gap-4">
              {NUBIAN_THEMES.map((item, idx) => (
                <motion.article
                  key={item.titleAr}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="rounded-xl border border-[#36515A]/80 bg-[#0B1418]/75 p-5 sm:p-6"
                >
                  <h3 className="font-ar-display text-lg font-semibold text-[#F2E7D6]">
                    {item.titleAr}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.85] text-[#C9C0B2]">
                    {item.bodyAr}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Authentic Nubia & Aswan Photography Diptych — compact viewport-friendly framing */}
        <div className="mx-auto mt-10 sm:mt-12 max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <figure className="overflow-hidden rounded-xl border border-[#36515A]/80 bg-[#0B1418]">
            <div className="h-52 sm:h-60 lg:h-[250px] w-full overflow-hidden">
              <img
                src="/images/country/nubia-village.jpg"
                alt="بيوت نوبية على ضفاف النيل وصخور أسوان في غرب سهيل"
                width={1280}
                height={837}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-t border-[#36515A]/60 px-4 py-2.5 text-xs text-[#C9C0B2]">
              بيوت النوبة على ضفاف النيل وصخور الجرانيت في أسوان
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-xl border border-[#36515A]/80 bg-[#0B1418]">
            <div className="h-52 sm:h-60 lg:h-[250px] w-full overflow-hidden">
              <img
                src="/images/country/nile-aswan.jpg"
                alt="المراكب الشراعية ونهر النيل في أسوان"
                width={1280}
                height={853}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-t border-[#36515A]/60 px-4 py-2.5 text-xs text-[#C9C0B2]">
              النيل والمراكب الشراعية في أسوان
            </figcaption>
          </figure>
        </div>
      </ChapterSection>

      <NileWaves variant="divider" />
    </div>
  );
};
