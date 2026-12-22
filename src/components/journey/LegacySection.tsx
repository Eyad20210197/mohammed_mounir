import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import { ATTRIBUTED_QUOTES, LEGACY_PILLARS } from '../../data/legacy';
import { ChapterSection } from './ChapterSection';
import { NubianPatternBorder } from '../nubian/NubianPatternBorder';
import { NubianStarMotif } from '../nubian/NubianStarMotif';

const ACCENT_BAR: Record<'ochre' | 'palm' | 'clay', string> = {
  ochre: 'bg-[#D19A54]',
  palm: 'bg-[#6F8F7E]',
  clay: 'bg-[#B24D3E]',
};

export const LegacySection: React.FC = () => {
  return (
    <div className="relative bg-[#123947]/25">
      <div className="border-y border-[#36515A]/60 bg-[#0B1418] py-3">
        <NubianPatternBorder height={28} opacity={0.75} />
      </div>

      <ChapterSection chapter={CHAPTERS.legacy} surface="surface">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-12 sm:mb-14">
          {LEGACY_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="rounded-xl border border-[#36515A]/80 bg-[#0B1418]/85 p-5 sm:p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-ar-display text-2xl font-bold text-[#D19A54]">
                  {pillar.number}
                </span>
                <span className={`h-1 w-10 rounded-full ${ACCENT_BAR[pillar.accent]}`} />
              </div>
              <h3 className="font-ar-display text-xl font-bold text-[#F2E7D6]">
                {pillar.titleAr}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.85] text-[#C9C0B2]">
                {pillar.bodyAr}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="font-ar-display text-2xl sm:text-3xl font-semibold text-[#F2E7D6]">
            من كلماته
          </h3>
          <NubianStarMotif size={24} opacity={0.8} className="hidden sm:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {ATTRIBUTED_QUOTES.map((q, idx) => (
            <motion.blockquote
              key={q.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              className="rounded-xl border border-[#D19A54]/40 bg-[#F2E7D6] text-[#0B1418] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center rounded-full bg-[#123947] px-3 py-1 text-[11px] font-medium text-[#F2E7D6]">
                    {q.themeAr}
                  </span>
                  <Quote className="h-5 w-5 text-[#B24D3E]/70" strokeWidth={1.75} />
                </div>

                <p className="font-ar-display text-lg sm:text-xl font-semibold leading-[1.7] text-[#0B1418]">
                  «{q.quoteAr}»
                </p>
              </div>

              <footer className="mt-5 pt-3.5 border-t border-[#0B1418]/15">
                <p className="text-xs font-semibold text-[#123947]">— {q.attributionAr}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </ChapterSection>
    </div>
  );
};
