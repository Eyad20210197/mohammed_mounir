export type ScreenCategory = 'all' | 'cinema' | 'television' | 'theater';

export interface ScreenWork {
  id: string;
  titleAr: string;
  titleEn: string;
  year: number;
  category: Exclude<ScreenCategory, 'all'>;
  categoryLabelAr: string;
  directorAr?: string;
  writerAr?: string;
  roleAr: string;
  descriptionAr: string;
  youtubeUrl: string;
  youtubeLabelAr: string;
  relatedSongId?: string;
  featured?: boolean;
}

export const SCREEN_CATEGORIES: { id: ScreenCategory; labelAr: string }[] = [
  { id: 'all', labelAr: 'الكل' },
  { id: 'cinema', labelAr: 'السينما' },
  { id: 'television', labelAr: 'التلفزيون' },
  { id: 'theater', labelAr: 'المسرح' },
];

function ytSearch(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export const FILMOGRAPHY_ARCHIVE: ScreenWork[] = [
  {
    id: 'hadootah-masreya-film',
    titleAr: 'حدوتة مصرية',
    titleEn: 'An Egyptian Story',
    year: 1982,
    category: 'cinema',
    categoryLabelAr: 'سينما',
    directorAr: 'يوسف شاهين',
    roleAr: 'مهدي',
    descriptionAr:
      'بوابته الكبرى إلى السينما مع يوسف شاهين، حيث حمل ملامح الشباب المصري وأغنياته التي صارت علامة للفيلم.',
    youtubeUrl: ytSearch('فيلم حدوتة مصرية يوسف شاهين محمد منير'),
    youtubeLabelAr: 'شاهد الفيلم على يوتيوب',
    relatedSongId: 'hadootah-masreya',
    featured: true,
  },
  {
    id: 'el-tawq-wal-eswera',
    titleAr: 'الطوق والأسورة',
    titleEn: 'The Collar and the Bracelet',
    year: 1986,
    category: 'cinema',
    categoryLabelAr: 'سينما',
    directorAr: 'خيري بشارة',
    writerAr: 'عن رواية يحيى الطاهر عبد الله',
    roleAr: 'الأستاذ محمد',
    descriptionAr:
      'أحد أبرز أفلام السينما الواقعية في الصعيد؛ قدّم فيه منير دوراً صادقاً يعكس تحولات المكان والذاكرة الشعبية.',
    youtubeUrl: ytSearch('فيلم الطوق والأسورة كامل خيري بشارة محمد منير'),
    youtubeLabelAr: 'شاهد الفيلم على يوتيوب',
  },
  {
    id: 'al-yawm-al-sades',
    titleAr: 'اليوم السادس',
    titleEn: 'The Sixth Day',
    year: 1986,
    category: 'cinema',
    categoryLabelAr: 'سينما',
    directorAr: 'يوسف شاهين',
    roleAr: 'فاتو',
    descriptionAr:
      'لقاء سينمائي استثنائي مع يوسف شاهين والنجمة داليدا في أجواء القاهرة الأربعينية.',
    youtubeUrl: ytSearch('فيلم اليوم السادس يوسف شاهين داليدا محمد منير'),
    youtubeLabelAr: 'شاهد الفيلم على يوتيوب',
  },
  {
    id: 'el-malek-howwa-el-malek',
    titleAr: 'الملك هو الملك',
    titleEn: 'The King Is the King',
    year: 1988,
    category: 'theater',
    categoryLabelAr: 'مسرح',
    directorAr: 'مراد منير',
    writerAr: 'سعد الله ونوس',
    roleAr: 'بطولة المسرحية',
    descriptionAr:
      'محطة مسرحية تاريخية جمعت الفكر والغناء الحي على الخشبة، ومنها ارتبط به لقبه الدائم «الكينج».',
    youtubeUrl: ytSearch('مسرحية الملك هو الملك كاملة محمد منير'),
    youtubeLabelAr: 'شاهد المسرحية على يوتيوب',
    featured: true,
  },
  {
    id: 'hekayat-el-ghareeb',
    titleAr: 'حكايات الغريب',
    titleEn: 'Tales of a Stranger',
    year: 1992,
    category: 'television',
    categoryLabelAr: 'فيلم تلفزيوني',
    directorAr: 'إنعام محمد علي',
    roleAr: 'سيد',
    descriptionAr:
      'دراما تلفزيونية مرموقة تدور حول حرب الاستنزاف وأكتوبر، أضفى عليها منير حضوراً دافئاً تمثيلاً وغناءً.',
    youtubeUrl: ytSearch('فيلم حكايات الغريب كامل محمد منير إنعام محمد علي'),
    youtubeLabelAr: 'شاهد العمل على يوتيوب',
  },
  {
    id: 'leih-ya-banafseg',
    titleAr: 'ليه يا بنفسج',
    titleEn: 'Why Violet?',
    year: 1993,
    category: 'cinema',
    categoryLabelAr: 'سينما',
    directorAr: 'رضوان الكاشف',
    roleAr: 'حضور غنائي ودرامي',
    descriptionAr:
      'من علامات سينما التسعينيات الإنسانية التي تعكس بساطة الحارة المصرية وهموم أهلها.',
    youtubeUrl: ytSearch('فيلم ليه يا بنفسج رضوان الكاشف محمد منير'),
    youtubeLabelAr: 'شاهد الفيلم على يوتيوب',
  },
  {
    id: 'al-masir',
    titleAr: 'المصير',
    titleEn: 'Destiny',
    year: 1997,
    category: 'cinema',
    categoryLabelAr: 'سينما',
    directorAr: 'يوسف شاهين',
    roleAr: 'مروان (المغني الجوال)',
    descriptionAr:
      'دوره السينمائي الأشهر في الأندلس دفاعاً عن الفكر والفن في مواجهة التعصب، وفيه غنّى «علي صوتك بالغنا».',
    youtubeUrl: ytSearch('فيلم المصير يوسف شاهين محمد منير'),
    youtubeLabelAr: 'شاهد الفيلم على يوتيوب',
    relatedSongId: 'ali-soutak',
    featured: true,
  },
  {
    id: 'gomhoreyat-zefta',
    titleAr: 'جمهورية زفتى',
    titleEn: 'Republic of Zefta',
    year: 1997,
    category: 'television',
    categoryLabelAr: 'مسلسل',
    roleAr: 'ربيع (تمثيلاً وغناءً)',
    descriptionAr:
      'دراما تاريخية تستحضر روح ثورة 1919 في مصر، شارك فيها منير تمثيلاً وبأغنيات ارتبطت بنبض العمل.',
    youtubeUrl: ytSearch('مسلسل جمهورية زفتى محمد منير'),
    youtubeLabelAr: 'شاهد المسلسل على يوتيوب',
  },
  {
    id: 'bakkar-series',
    titleAr: 'بكار',
    titleEn: 'Bakkar',
    year: 1998,
    category: 'television',
    categoryLabelAr: 'رسوم متحركة',
    directorAr: 'منى أبو النصر',
    roleAr: 'تتر البداية والنهاية',
    descriptionAr:
      'مسلسل الرسوم المتحركة الذي نقل صورة الطفل النوبي وحكايات الجنوب إلى كل بيت مصري في رمضان.',
    youtubeUrl: ytSearch('مسلسل بكار محمد منير'),
    youtubeLabelAr: 'شاهد على يوتيوب',
    relatedSongId: 'bakkar',
  },
  {
    id: 'dunia-film',
    titleAr: 'دنيا',
    titleEn: 'Dunia',
    year: 2005,
    category: 'cinema',
    categoryLabelAr: 'سينما',
    directorAr: 'جوسلين صعب',
    roleAr: 'بشير',
    descriptionAr:
      'أداء هادئ لشخصية شاعر يفتح آفاق الحرية والوعي الفني في دراما سينمائية جريئة.',
    youtubeUrl: ytSearch('فيلم دنيا محمد منير حنان ترك'),
    youtubeLabelAr: 'شاهد الفيلم على يوتيوب',
  },
  {
    id: 'al-moghani-series',
    titleAr: 'المغني',
    titleEn: 'The Singer',
    year: 2016,
    category: 'television',
    categoryLabelAr: 'مسلسل',
    roleAr: 'البطولة',
    descriptionAr:
      'عمل درامي غنائي مستلهم من محطات مسيرته الفنية وعلاقته بالموسيقى والجمهور.',
    youtubeUrl: ytSearch('مسلسل المغني محمد منير'),
    youtubeLabelAr: 'شاهد المسلسل على يوتيوب',
  },
];
