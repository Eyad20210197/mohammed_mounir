import React from 'react';
import { RootsChapter } from './RootsChapter';
import { LandChapter } from './LandChapter';
import { Timeline } from './Timeline';
import { StruggleChapter } from './StruggleChapter';
import { KingChapter } from './KingChapter';
import { MusicArchive } from './MusicArchive';
import { Filmography } from './Filmography';
import { LegacySection } from './LegacySection';
import { MemorialSection } from './MemorialSection';

export const LifeJourney: React.FC = () => {
  return (
    <div className="relative w-full">
      {/* Chapter 01 — الجذور */}
      <RootsChapter />

      {/* Chapter 02 — النوبة */}
      <LandChapter />

      {/* Chapter 03 — بداية الحكاية (Chronological Timeline) */}
      <Timeline />

      {/* Chapter 04 — الطريق لم يكن سهلاً */}
      <StruggleChapter />

      {/* Chapter 05 — الملك */}
      <KingChapter />

      {/* Chapter 06 — أغاني لا تنسى (Interactive Music Archive) */}
      <MusicArchive />

      {/* Chapter 07 — منير في السينما والتلفزيون */}
      <Filmography />

      {/* Chapter 08 — صوت الأجيال */}
      <LegacySection />

      {/* Chapter 09 — الوداع */}
      <MemorialSection />
    </div>
  );
};
