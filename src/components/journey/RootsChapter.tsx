import React from 'react';
import { motion } from 'framer-motion';
import { CHAPTERS } from '../../data/chapters';
import { ChapterSection } from './ChapterSection';
import { NubianPalmTree } from '../nubian/NubianPalmTree';
import { NubianPatternBorder } from '../nubian/NubianPatternBorder';

export const RootsChapter: React.FC = () => {
  return (
    <ChapterSection chapter={CHAPTERS.roots} surface="night" className="overflow-hidden">
      {/* Subtle Nubian Palm accent on wide screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute left-4 bottom-10 w-52 opacity-35"
      >
        <NubianPalmTree opacity={0.6} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Authentic Upper Egypt / Nile Palms at Dusk Photograph (Mobile first: appears right after heading) */}
        <motion.figure
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 lg:order-2 overflow-hidden rounded-xl border border-[#36515A]/80 bg-[#10252C]"
        >
          <div className="h-52 sm:h-64 lg:h-[280px] w-full overflow-hidden">
            <img
              src="/images/country/nile-sunset.jpg"
              alt="نخيل وضفاف النيل عند الغروب في جنوب مصر"
              width={1280}
              height={850}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="border-t border-[#36515A]/60 px-4 py-2.5 text-xs text-[#C9C0B2]">
            ضفاف النيل والنخيل في جنوب مصر — حيث تشكّلت ملامح الطفولة والانتماء
          </figcaption>
        </motion.figure>

        {/* Clean, Jargon-Free Arabic Editorial Biography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7 lg:order-1 space-y-5 max-w-2xl"
        >
          <p className="text-lg sm:text-[19px] leading-[1.9] text-[#F2E7D6]">
            في العاشر من أكتوبر عام <span className="text-[#D19A54] font-semibold">1954</span>، في
            قرية <strong className="font-semibold text-[#F2E7D6]">منشية النوبة</strong> بأسوان،
            وُلد محمد منير وسط أسرة نوبية تعيش على إيقاع النيل ودفء البيوت المفتوحة على الغناء
            الجماعي.
          </p>

          <p className="text-base leading-[1.9] text-[#C9C0B2]">
            في تلك البيئة الجنوبية، كانت الموسيقى جزءاً من الحياة اليومية؛ حاضرة في الأفراح،
            وسهرات المساء، وصوت الدف والكف، والحكايات المتوارثة على ضفاف النهر. هناك تشكّلت أذن
            منير الأولى على السلم الخماسي النوبي، وتشرّبت ذاكرته بساطة التعبير وصدق الإحساس.
          </p>

          <p className="text-base leading-[1.9] text-[#C9C0B2]">
            ومهما ابتعدت به الرحلة نحو القاهرة ومسارح العالم، بقي ذلك الطفل القادم من أقصى الجنوب
            حاضراً في كل جملة غنائية؛ يحمل إيقاع المكان ووفاءه الدائم لجذوره.
          </p>

          <div className="pt-2">
            <NubianPatternBorder height={20} opacity={0.65} />
          </div>
        </motion.div>
      </div>
    </ChapterSection>
  );
};
