import React from 'react';
import { motion } from 'framer-motion';
import { CHAPTERS } from '../../data/chapters';
import { ChapterSection } from './ChapterSection';
import { NubianPatternBorder } from '../nubian/NubianPatternBorder';

const CHALLENGES = [
  {
    index: '٠١',
    titleAr: 'رفض القالب السائد في السبعينيات',
    bodyAr:
      'حين بدأ منير في منتصف السبعينيات، كانت الساحة الغنائية موزعة بين الطرب الكلاسيكي الطويل والأغنية الاستهلاكية السريعة. اختار طريقاً ثالثاً: وقفة حرة على المسرح، وكلمات مهمومة بالناس، وصوت لا يتصنع الفخامة التقليدية.',
  },
  {
    index: '٠٢',
    titleAr: 'التمسك بالهوية النوبية دون تنازل',
    bodyAr:
      'كان من السهل أن يذوب مطرب شاب في النمط السائد ليحصد انتشاراً سريعاً؛ لكن منير أصرّ على أن يبقى المقام النوبي والإيقاع الجنوبي جزءاً أصيلاً من مشروعه، حتى لو احتاج الجمهور وقتاً ليتآلف مع هذا اللون الجديد.',
  },
  {
    index: '٠٣',
    titleAr: 'معادلة المزج الصعبة: التراث مع الجاز والروك',
    bodyAr:
      'الجمع بين الإيقاع النوبي التراثي وآلات الجاز والباص جيتار والدرامز كان مغامرة فنية حقيقية. مع «علموني عينيكي» (1977) و«بنتولد» (1978) لم يتحقق الانتشار الكاسح فوراً، إلى أن جاء التحول الحاسم في «شبابيك» عام 1981.',
  },
];

export const StruggleChapter: React.FC = () => {
  return (
    <div className="relative">
      <ChapterSection chapter={CHAPTERS.struggle} surface="surface">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Editorial Opening Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 rounded-xl border border-[#B24D3E]/45 bg-[#0B1418]/85 p-6 sm:p-8"
          >
            <span className="inline-block rounded-full bg-[#B24D3E]/20 border border-[#B24D3E]/45 px-3 py-1 text-xs text-[#F2E7D6] mb-5">
              نقطة التحول · 1977 — 1981
            </span>
            <h3 className="font-ar-display text-2xl sm:text-[26px] font-bold leading-[1.45] text-[#F2E7D6]">
              «أي فن حقيقي يحتاج إلى نضال»
            </h3>
            <p className="mt-4 text-sm sm:text-base leading-[1.9] text-[#C9C0B2]">
              لم يصل محمد منير إلى لقب «الكينج» بضربة حظ، بل عبر سنوات من التجريب والإصرار على
              مشروع موسيقي مستقل. لم يحاول أن يشبه أحداً، بل انتظر حتى وجد الجمهور نفسه في صوته.
            </p>
            <div className="mt-6 pt-5 border-t border-[#36515A]/70 text-xs text-[#9DADA9]">
              منعطف «شبابيك» (1981) بالتعاون مع فرقة يحيى خليل كان اللحظة التي أثبتت أن المغامرة
              الفنية الصادقة قادرة على قيادة الذائقة العامة.
            </div>
          </motion.div>

          {/* Three Historically Grounded Challenge Pillars */}
          <div className="lg:col-span-7 space-y-4">
            {CHALLENGES.map((item, idx) => (
              <motion.article
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="rounded-xl border border-[#36515A]/80 bg-[#0B1418]/75 p-5 sm:p-6 flex items-start gap-4"
              >
                <span className="font-ar-display text-xl font-bold text-[#D19A54] shrink-0 mt-0.5">
                  {item.index}
                </span>
                <div>
                  <h3 className="font-ar-display text-lg font-semibold text-[#F2E7D6]">
                    {item.titleAr}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.85] text-[#C9C0B2]">
                    {item.bodyAr}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </ChapterSection>

      <div className="bg-[#0B1418] py-2 border-t border-[#36515A]/40">
        <NubianPatternBorder height={24} opacity={0.68} />
      </div>
    </div>
  );
};
