export type SongCollectionId =
  | 'all'
  | 'beginnings'
  | 'timeless'
  | 'love'
  | 'nubia'
  | 'homeland'
  | 'generations';

export interface SongCollection {
  id: SongCollectionId;
  labelAr: string;
  labelEn: string;
  accent: 'ochre' | 'clay' | 'palm' | 'cream';
}

export interface SongTrack {
  id: string;
  titleAr: string;
  titleEn: string;
  artistAr: string;
  albumAr?: string;
  year?: number;
  lyricistAr?: string;
  composerAr?: string;
  collections: Exclude<SongCollectionId, 'all'>[];
  chapterId?: string;
  chapterLabelAr?: string;
  contextAr: string;
  /** Drop-in path inside public/audio/ */
  audioSrc: string;
  expectedFilename: string;
  /** Subtle cultural accent matching brand palette (never invented album art) */
  motifTone: 'ochre' | 'clay' | 'palm' | 'nile';
}

export const SONG_COLLECTIONS: SongCollection[] = [
  { id: 'all', labelAr: 'كل الأغاني', labelEn: 'All Songs', accent: 'cream' },
  { id: 'beginnings', labelAr: 'البدايات', labelEn: 'The Beginnings', accent: 'ochre' },
  { id: 'timeless', labelAr: 'الأغاني الخالدة', labelEn: 'Timeless Classics', accent: 'ochre' },
  { id: 'love', labelAr: 'أغاني الحب', labelEn: 'Songs of Love', accent: 'clay' },
  { id: 'nubia', labelAr: 'أغاني النوبة', labelEn: 'Songs of Nubia', accent: 'palm' },
  { id: 'homeland', labelAr: 'أغاني الوطن والحرية', labelEn: 'Homeland & Freedom', accent: 'clay' },
  {
    id: 'generations',
    labelAr: 'الأغاني التي ارتبطت بأجيال كاملة',
    labelEn: 'Songs of Generations',
    accent: 'palm',
  },
];

export const SONGS_MANIFEST: SongTrack[] = [
  {
    id: 'alemony-eneeki',
    titleAr: 'علموني عينيكي',
    titleEn: 'Alemony Eneeki',
    artistAr: 'محمد منير',
    albumAr: 'علموني عينيكي',
    year: 1977,
    lyricistAr: 'عبد الرحيم منصور',
    composerAr: 'هاني شنودة',
    collections: ['beginnings', 'love'],
    chapterId: 'chapter-journey',
    chapterLabelAr: 'بداية الحكاية',
    contextAr:
      'الأغنية التي حملت اسم ألبومه الأول عام 1977، وأعلنت ميلاد صوت مختلف يجمع بين دفء الجنوب وروح الموسيقى المعاصرة.',
    audioSrc: '/audio/alemony-eneeki.mp3',
    expectedFilename: 'alemony-eneeki.mp3',
    motifTone: 'ochre',
  },
  {
    id: 'shagar-el-lamoon',
    titleAr: 'شجر الليمون',
    titleEn: 'Shagar El-Lamoon',
    artistAr: 'محمد منير',
    albumAr: 'شبابيك',
    year: 1981,
    lyricistAr: 'عبد الرحيم منصور',
    composerAr: 'أحمد منيب',
    collections: ['beginnings', 'nubia', 'timeless'],
    chapterId: 'chapter-roots',
    chapterLabelAr: 'الجذور',
    contextAr:
      'ثمرة التعاون الوثيق بين منير والشاعر عبد الرحيم منصور والموسيقار النوبي أحمد منيب؛ حنين نقي للبيت والظل والجذور.',
    audioSrc: '/audio/shagar-el-lamoon.mp3',
    expectedFilename: 'shagar-el-lamoon.mp3',
    motifTone: 'palm',
  },
  {
    id: 'el-leila-ya-samra',
    titleAr: 'الليلة يا سمرا',
    titleEn: 'El Leila Ya Samra',
    artistAr: 'محمد منير',
    albumAr: 'شبابيك',
    year: 1981,
    lyricistAr: 'فؤاد حداد',
    composerAr: 'أحمد منيب',
    collections: ['nubia', 'timeless', 'generations'],
    chapterId: 'chapter-land',
    chapterLabelAr: 'النوبة',
    contextAr:
      'من ألحان أحمد منيب وكلمات فؤاد حداد؛ إيقاع نوبي نابض بالبهجة تحول إلى نشيد مفتوح يردده الجمهور في كل حفل.',
    audioSrc: '/audio/el-leila-ya-samra.mp3',
    expectedFilename: 'el-leila-ya-samra.mp3',
    motifTone: 'palm',
  },
  {
    id: 'shababeek',
    titleAr: 'شبابيك',
    titleEn: 'Shababeek',
    artistAr: 'محمد منير',
    albumAr: 'شبابيك',
    year: 1981,
    lyricistAr: 'مجدي نجيب',
    composerAr: 'أحمد منيب',
    collections: ['timeless', 'generations', 'beginnings'],
    chapterId: 'chapter-struggle',
    chapterLabelAr: 'الطريق لم يكن سهلاً',
    contextAr:
      'نقطة التحول الكبرى في مسيرة منير وتاريخ الأغنية المصرية الحديثة، بالتعاون مع فرقة يحيى خليل وتوزيع جاز متمرد.',
    audioSrc: '/audio/shababeek.mp3',
    expectedFilename: 'shababeek.mp3',
    motifTone: 'ochre',
  },
  {
    id: 'hadootah-masreya',
    titleAr: 'حدوتة مصرية',
    titleEn: 'Hadootah Masreya',
    artistAr: 'محمد منير',
    albumAr: 'حدوتة مصرية',
    year: 1982,
    lyricistAr: 'عبد الرحيم منصور',
    composerAr: 'أحمد منيب',
    collections: ['homeland', 'timeless'],
    chapterId: 'chapter-cinema',
    chapterLabelAr: 'منير في السينما والتلفزيون',
    contextAr:
      'ارتبطت بفيلم يوسف شاهين الشهير عام 1982، وجسّدت حكاية الإنسان المصري بين الحلم والتعب والانتماء.',
    audioSrc: '/audio/hadootah-masreya.mp3',
    expectedFilename: 'hadootah-masreya.mp3',
    motifTone: 'clay',
  },
  {
    id: 'etkalemy',
    titleAr: 'اتكلمي',
    titleEn: 'Etkalemy',
    artistAr: 'محمد منير',
    albumAr: 'اتكلمي',
    year: 1983,
    collections: ['homeland', 'beginnings'],
    contextAr:
      'عمل بارز من مطلع الثمانينيات يجمع بين الصدق الغنائي والتساؤل الإنساني والاجتماعي في صوت منير المبكر.',
    audioSrc: '/audio/etkalemy.mp3',
    expectedFilename: 'etkalemy.mp3',
    motifTone: 'nile',
  },
  {
    id: 'west-el-dayra',
    titleAr: 'وسط الدايرة',
    titleEn: 'West El Dayra',
    artistAr: 'محمد منير',
    albumAr: 'وسط الدايرة',
    year: 1987,
    collections: ['timeless', 'homeland'],
    chapterId: 'chapter-king',
    chapterLabelAr: 'الملك',
    contextAr:
      'إحدى علامات أواخر الثمانينيات التي رسخت حضور منير كصوت يعبر عن الحيرة الجماعية والتمسك بالإنسان.',
    audioSrc: '/audio/west-el-dayra.mp3',
    expectedFilename: 'west-el-dayra.mp3',
    motifTone: 'ochre',
  },
  {
    id: 'ali-soutak',
    titleAr: 'علي صوتك بالغنا',
    titleEn: 'Ali Soutak Bel Ghona',
    artistAr: 'محمد منير',
    albumAr: 'فيلم المصير',
    year: 1997,
    lyricistAr: 'كوثر مصطفى',
    composerAr: 'كمال الطويل',
    collections: ['homeland', 'timeless', 'generations'],
    chapterId: 'chapter-legacy',
    chapterLabelAr: 'صوت الأجيال',
    contextAr:
      'قدّمها منير في فيلم «المصير» ليوسف شاهين بدور المغني مروان، فأصبحت بياناً خالداً للحرية والفن في وجه التعصب.',
    audioSrc: '/audio/ali-soutak.mp3',
    expectedFilename: 'ali-soutak.mp3',
    motifTone: 'clay',
  },
  {
    id: 'bakkar',
    titleAr: 'بكار',
    titleEn: 'Bakkar',
    artistAr: 'محمد منير',
    albumAr: 'تتر مسلسل بكار',
    year: 1998,
    lyricistAr: 'كوثر مصطفى',
    composerAr: 'عمرو أبو ذكري',
    collections: ['nubia', 'generations'],
    contextAr:
      'أغنية طفولة كاملة حملت ملامح الطفل النوبي «بكار» وصوت منير الدافئ إلى كل بيت مصري مع كل رمضان.',
    audioSrc: '/audio/bakkar.mp3',
    expectedFilename: 'bakkar.mp3',
    motifTone: 'palm',
  },
  {
    id: 'fi-eshq-el-banat',
    titleAr: 'في عشق البنات',
    titleEn: 'Fi Eshq El Banat',
    artistAr: 'محمد منير',
    albumAr: 'في عشق البنات',
    year: 2000,
    collections: ['love', 'generations'],
    contextAr:
      'عنوان ألبوم الألفية الذي قاد موجة جماهيرية واسعة ربطت جيلاً جديداً بأسلوب محمد منير الحر والمبهج.',
    audioSrc: '/audio/fi-eshq-el-banat.mp3',
    expectedFilename: 'fi-eshq-el-banat.mp3',
    motifTone: 'clay',
  },
  {
    id: 'naanaa-el-genaina',
    titleAr: 'نعناع الجنينة',
    titleEn: 'Naanaa El Genaina',
    artistAr: 'محمد منير',
    albumAr: 'في عشق البنات',
    year: 2000,
    lyricistAr: 'تراث نوبي',
    composerAr: 'تراث نوبي',
    collections: ['nubia', 'generations', 'timeless'],
    contextAr:
      'أغنية من التراث النوبي أعاد منير تقديمها بروح معاصرة فصارت جسراً موسيقياً بين ضفاف النوبة والشارع المصري.',
    audioSrc: '/audio/naanaa-el-genaina.mp3',
    expectedFilename: 'naanaa-el-genaina.mp3',
    motifTone: 'palm',
  },
  {
    id: 'so-ya-so',
    titleAr: 'سو يا سو',
    titleEn: 'So Ya So',
    artistAr: 'محمد منير',
    albumAr: 'أنا قلبي مساكن شعبية',
    year: 2001,
    lyricistAr: 'كوثر مصطفى',
    composerAr: 'فلكلور وتوزيع معاصر',
    collections: ['nubia', 'generations'],
    contextAr:
      'إيقاع فلكلوري نابض بالحياة من ألبوم «أنا قلبي مساكن شعبية»، يمزج روح الجنوب ببهجة الحفلات الحية.',
    audioSrc: '/audio/so-ya-so.mp3',
    expectedFilename: 'so-ya-so.mp3',
    motifTone: 'ochre',
  },
  {
    id: 'lama-el-naseem',
    titleAr: 'لما النسيم',
    titleEn: 'Lama El Naseem',
    artistAr: 'محمد منير',
    albumAr: 'أنا قلبي مساكن شعبية',
    year: 2001,
    lyricistAr: 'بهاء الدين محمد',
    composerAr: 'حسن أبو السعود',
    collections: ['love', 'timeless'],
    contextAr:
      'إحدى أرق أغنيات الحب في مشوار منير، حيث يلتقي هدوء البوح بعذوبة اللحن الشرقي الدافئ.',
    audioSrc: '/audio/lama-el-naseem.mp3',
    expectedFilename: 'lama-el-naseem.mp3',
    motifTone: 'clay',
  },
  {
    id: 'younes',
    titleAr: 'يونس',
    titleEn: 'Younes',
    artistAr: 'محمد منير',
    albumAr: 'طعم البيوت',
    year: 2008,
    lyricistAr: 'عبد الرحمن الأبنودي',
    composerAr: 'محمد رحيم',
    collections: ['timeless', 'generations', 'love'],
    chapterId: 'chapter-farewell',
    chapterLabelAr: 'الوداع',
    contextAr:
      'شعر عبد الرحمن الأبنودي بصوت محمد منير في ألبوم «طعم البيوت»؛ حكاية سفر وشوق وذاكرة تبقى رغم الغياب.',
    audioSrc: '/audio/younes.mp3',
    expectedFilename: 'younes.mp3',
    motifTone: 'nile',
  },
];
