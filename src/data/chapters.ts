export interface ChapterMeta {
  number: string;
  id: string;
  navId?: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  recommendedSongId?: string;
  recommendationNoteAr?: string;
}

export const CHAPTERS: Record<string, ChapterMeta> = {
  roots: {
    number: '01',
    id: 'chapter-roots',
    navId: 'roots',
    titleAr: 'الجذور',
    titleEn: 'THE ROOTS',
    subtitleAr: 'منشية النوبة، أسوان — حيث بدأت النغمة الأولى',
    recommendedSongId: 'shagar-el-lamoon',
    recommendationNoteAr: '«شجر الليمون» — ألحان أحمد منيب وكلمات عبد الرحيم منصور',
  },
  land: {
    number: '02',
    id: 'chapter-land',
    titleAr: 'النوبة',
    titleEn: 'THE LAND',
    subtitleAr: 'لم تكن النوبة مجرد مكان على الخريطة، بل كانت هويةً وإيقاع حياة',
    recommendedSongId: 'el-leila-ya-samra',
    recommendationNoteAr: '«الليلة يا سمرا» — نبض النوبة الذي عبر الأجيال',
  },
  journey: {
    number: '03',
    id: 'chapter-journey',
    navId: 'journey',
    titleAr: 'بداية الحكاية',
    titleEn: 'THE JOURNEY',
    subtitleAr: 'من ضفاف أسوان إلى القاهرة — الدراسة واللقاءات التي صنعت المشروع',
    recommendedSongId: 'alemony-eneeki',
    recommendationNoteAr: '«علموني عينيكي» (1977) — أولى خطوات البداية',
  },
  struggle: {
    number: '04',
    id: 'chapter-struggle',
    titleAr: 'الطريق لم يكن سهلاً',
    titleEn: 'THE STRUGGLE',
    subtitleAr: 'التمسك بالهوية النوبية وكسر القوالب السائدة',
    recommendedSongId: 'shababeek',
    recommendationNoteAr: '«شبابيك» (1981) — نقطة التحول الكبرى',
  },
  king: {
    number: '05',
    id: 'chapter-king',
    titleAr: 'الملك',
    titleEn: 'THE KING',
    subtitleAr: 'الانطلاقة الكبرى والألبومات التي غيّرت شكل الأغنية العربية',
    recommendedSongId: 'west-el-dayra',
    recommendationNoteAr: '«وسط الدايرة» (1987)',
  },
  music: {
    number: '06',
    id: 'chapter-music',
    navId: 'music',
    titleAr: 'أغاني صنعت الحكاية',
    titleEn: 'THE MUSIC',
    subtitleAr: 'اختر أغنية لترافقك طوال الرحلة',
  },
  cinema: {
    number: '07',
    id: 'chapter-cinema',
    navId: 'cinema',
    titleAr: 'منير في السينما والتلفزيون',
    titleEn: 'CINEMA & STAGE',
    subtitleAr: 'حضور إنساني وفني امتد من عدسة يوسف شاهين إلى خشبة المسرح والشاشة',
    recommendedSongId: 'hadootah-masreya',
    recommendationNoteAr: '«حدوتة مصرية» (1982)',
  },
  legacy: {
    number: '08',
    id: 'chapter-legacy',
    navId: 'legacy',
    titleAr: 'صوت الأجيال',
    titleEn: 'A VOICE OF GENERATIONS',
    subtitleAr: 'كيف تحوّل صوت قادم من أقصى الجنوب إلى ذاكرة مشتركة لملايين المصريين والعرب',
    recommendedSongId: 'ali-soutak',
    recommendationNoteAr: '«علي صوتك بالغنا» (1997)',
  },
  farewell: {
    number: '09',
    id: 'chapter-farewell',
    titleAr: 'الوداع',
    titleEn: 'FAREWELL',
    subtitleAr: '1954 — 2026',
    recommendedSongId: 'younes',
    recommendationNoteAr: '«يونس» — كلمات عبد الرحمن الأبنودي',
  },
};

export interface HighlightAlbum {
  titleAr: string;
  titleEn: string;
  year: number;
  noteAr: string;
  keyTrackId?: string;
}

export const LANDMARK_ALBUMS: HighlightAlbum[] = [
  {
    titleAr: 'علموني عينيكي',
    titleEn: 'Alemony Eneeki',
    year: 1977,
    noteAr: 'الألبوم الأول الذي جمع كلمات عبد الرحيم منصور وتوزيع هاني شنودة.',
    keyTrackId: 'alemony-eneeki',
  },
  {
    titleAr: 'شبابيك',
    titleEn: 'Shababeek',
    year: 1981,
    noteAr: 'العلامة الفارقة مع فرقة يحيى خليل؛ مزج غير مسبوق بين النوبة والجاز.',
    keyTrackId: 'shababeek',
  },
  {
    titleAr: 'حدوتة مصرية',
    titleEn: 'Hadootah Masreya',
    year: 1982,
    noteAr: 'تلاقي الأغنية بالسينما المستقلة والانحياز للشارع المصري.',
    keyTrackId: 'hadootah-masreya',
  },
  {
    titleAr: 'وسط الدايرة',
    titleEn: 'West El Dayra',
    year: 1987,
    noteAr: 'تأكيد نضج التجربة الغنائية وصوت جيل يبحث عن الحرية والصدق.',
    keyTrackId: 'west-el-dayra',
  },
  {
    titleAr: 'في عشق البنات',
    titleEn: 'Fi Eshq El Banat',
    year: 2000,
    noteAr: 'انطلاقة الألفية التي أعادت التراث النوبي إلى صدارة المشهد.',
    keyTrackId: 'fi-eshq-el-banat',
  },
  {
    titleAr: 'أنا قلبي مساكن شعبية',
    titleEn: 'Ana Alby Masaken Shabya',
    year: 2001,
    noteAr: 'بيان انحياز للإنسان البسيط، ضم «سو يا سو» و«لما النسيم».',
    keyTrackId: 'so-ya-so',
  },
  {
    titleAr: 'طعم البيوت',
    titleEn: "Ta'm El Beyout",
    year: 2008,
    noteAr: 'رحلة دافئة في الحنين والذاكرة حملت قصيدة «يونس».',
    keyTrackId: 'younes',
  },
  {
    titleAr: 'باب الجمال',
    titleEn: 'Bab El Jamal',
    year: 2021,
    noteAr: 'من آخر محطات الألبومات الحديثة التي حافظ فيها على روحه المتجددة.',
  },
];
