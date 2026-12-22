import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NubianStarMotif } from '../nubian/NubianStarMotif';

export interface NavItem {
  id: string;
  targetId: string;
  labelAr: string;
  labelEn: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'story', targetId: 'hero', labelAr: 'الحكاية', labelEn: 'Story' },
  { id: 'roots', targetId: 'chapter-roots', labelAr: 'الجذور', labelEn: 'Roots' },
  { id: 'journey', targetId: 'chapter-journey', labelAr: 'الرحلة', labelEn: 'Journey' },
  { id: 'music', targetId: 'chapter-music', labelAr: 'الأغاني', labelEn: 'Music' },
  { id: 'cinema', targetId: 'chapter-cinema', labelAr: 'السينما', labelEn: 'Cinema' },
  { id: 'legacy', targetId: 'chapter-legacy', labelAr: 'الإرث', labelEn: 'Legacy' },
];

const CHAPTER_SECTION_MAP: { sectionId: string; navId: string; titleAr: string }[] = [
  { sectionId: 'hero', navId: 'story', titleAr: 'الحكاية' },
  { sectionId: 'chapter-roots', navId: 'roots', titleAr: 'الجذور' },
  { sectionId: 'chapter-land', navId: 'roots', titleAr: 'النوبة' },
  { sectionId: 'chapter-journey', navId: 'journey', titleAr: 'بداية الحكاية' },
  { sectionId: 'chapter-struggle', navId: 'journey', titleAr: 'الطريق لم يكن سهلاً' },
  { sectionId: 'chapter-king', navId: 'journey', titleAr: 'الملك' },
  { sectionId: 'chapter-music', navId: 'music', titleAr: 'أغاني لا تنسى' },
  { sectionId: 'chapter-cinema', navId: 'cinema', titleAr: 'السينما والتلفزيون' },
  { sectionId: 'chapter-legacy', navId: 'legacy', titleAr: 'صوت الأجيال' },
  { sectionId: 'chapter-farewell', navId: 'legacy', titleAr: 'الوداع' },
];

export const ResponsiveNavigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNavId, setActiveNavId] = useState('story');
  const [activeChapterTitle, setActiveChapterTitle] = useState('الحكاية');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      // Determine active section cleanly using document-absolute coordinates
      const probeY = y + window.innerHeight * 0.35;
      let current = CHAPTER_SECTION_MAP[0];
      for (const entry of CHAPTER_SECTION_MAP) {
        const el = document.getElementById(entry.sectionId);
        if (el) {
          const absTop = el.getBoundingClientRect().top + y;
          if (absTop <= probeY) {
            current = entry;
          }
        }
      }
      setActiveNavId(current.navId);
      setActiveChapterTitle(current.titleAr);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (targetId: string) => {
    setMobileMenuOpen(false);
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0B1418]/94 border-b border-[#36515A]/65 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0B1418]/85 via-[#0B1418]/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark — Arabic first */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('hero');
          }}
          className="flex items-center gap-3 group"
        >
          <NubianStarMotif size={26} className="transition-transform duration-500 group-hover:rotate-45" />
          <div className="flex flex-col">
            <span className="font-ar-display text-base sm:text-lg font-bold leading-tight text-[#F2E7D6]">
              محمد منير
            </span>
            <span className="text-[11px] leading-tight text-[#D19A54]">
              حكاية صوت لا يغيب
            </span>
          </div>
        </a>

        {/* Desktop Arabic Navigation */}
        <nav aria-label="التنقل الرئيسي في الفصول" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNavId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.targetId}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.targetId);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#D19A54]' : 'text-[#C9C0B2] hover:text-[#F2E7D6]'
                }`}
              >
                <span>{item.labelAr}</span>
                {/* Restrained geometric diamond indicator */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavDiamond"
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rotate-45 bg-[#D19A54]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Active chapter quiet indicator (Desktop) + Mobile menu trigger */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 border-r border-[#36515A]/70 pr-4 text-xs text-[#9DADA9]">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D19A54]/80" aria-hidden="true" />
            <span>{activeChapterTitle}</span>
          </div>

          {/* Mobile current chapter label + hamburger */}
          <div className="flex md:hidden items-center gap-2.5">
            <span className="text-xs text-[#D19A54] font-medium max-w-[120px] truncate">
              {activeChapterTitle}
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#36515A]/80 bg-[#10252C]/80 text-[#F2E7D6] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-[#123947]/40">
        <div
          className="h-full bg-[#D19A54] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile RTL Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="قائمة التنقل للجوال"
            className="md:hidden overflow-hidden border-b border-[#36515A] bg-[#0B1418]/98 backdrop-blur-md"
          >
            <div className="px-5 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.targetId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.targetId);
                    }}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-base transition-colors ${
                      isActive
                        ? 'bg-[#123947]/80 text-[#D19A54] font-semibold'
                        : 'text-[#F2E7D6] hover:bg-[#10252C]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rotate-45 ${
                          isActive ? 'bg-[#D19A54]' : 'bg-[#36515A]'
                        }`}
                      />
                      {item.labelAr}
                    </span>
                    <span lang="en" dir="ltr" className="text-[11px] uppercase tracking-[0.18em] text-[#9DADA9]">
                      {item.labelEn}
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
