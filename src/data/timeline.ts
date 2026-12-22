export interface TimelineEvent {
  year: string;
  exactDateAr?: string;
  titleAr: string;
  titleEn: string;
  locationAr: string;
  descriptionAr: string;
  verification: 'documented' | 'historical-context';
  songId?: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1954',
    exactDateAr: '10 أكتوبر 1954',
    titleAr: 'الميلاد في منشية النوبة',
    titleEn: 'Birth in Manshiyat Al-Nuba',
    locationAr: 'منشية النوبة، أسوان',
    descriptionAr:
      'وُلد محمد منير في عائلة نوبية بقرية منشية النوبة بأسوان، حيث تشكلت أذنه الموسيقية الأولى على إيقاعات النيل والأفراح والتراث النوبي الحي.',
    verification: 'documented',
    songId: 'shagar-el-lamoon',
  },
  {
    year: '1963–1964',
    titleAr: 'التهجير وبناء السد العالي',
    titleEn: 'High Dam & Nubian Relocation',
    locationAr: 'النوبة وأسوان',
    descriptionAr:
      'مع بناء السد العالي وتكوّن بحيرة ناصر وغرق القرى النوبية القديمة، انتقلت عائلات النوبة إلى مناطق التهجير. ظلت ذاكرة الأرض القديمة والأغاني المتوارثة ركيزة وجدانية دائمة في مشروعه الفني.',
    verification: 'historical-context',
    songId: 'el-leila-ya-samra',
  },
  {
    year: 'السبعينيات',
    titleAr: 'الانتقال إلى القاهرة والدراسة',
    titleEn: 'Move to Cairo & Applied Arts',
    locationAr: 'القاهرة — جامعة حلوان',
    descriptionAr:
      'انتقل إلى القاهرة ودرس في كلية الفنون التطبيقية بجامعة حلوان (قسم الفوتوغرافيا والسينما والتلفزيون)، وهي الدراسة التي صقلت وعيه بالصورة والحكاية البصرية إلى جانب شغفه بالغناء.',
    verification: 'documented',
  },
  {
    year: '1977',
    titleAr: 'ألبوم «علموني عينيكي» واللقاء الذهبي',
    titleEn: 'Debut Album: Alemony Eneeki',
    locationAr: 'القاهرة',
    descriptionAr:
      'أصدر ألبومه الأول «علموني عينيكي» بالتعاون مع الشاعر عبد الرحيم منصور، والموسيقار النوبي أحمد منيب الذي احتضن صوته ودرّبه، والموسيقار هاني شنودة الذي وزّع ألحان البدايات بروح حداثية.',
    verification: 'documented',
    songId: 'alemony-eneeki',
  },
  {
    year: '1981',
    titleAr: 'ثورة «شبابيك» الموسيقية',
    titleEn: 'Shababeek Breakthrough',
    locationAr: 'القاهرة',
    descriptionAr:
      'بالتعاون مع فرقة يحيى خليل، صدر ألبوم «شبابيك» ليُحدث تحولاً عميقاً في الأغنية العربية عبر دمج الإيقاع والمقام النوبي بالجاز والفيوجن.',
    verification: 'documented',
    songId: 'shababeek',
  },
  {
    year: '1982',
    titleAr: '«حدوتة مصرية» وبداية رحلة السينما',
    titleEn: 'An Egyptian Story with Youssef Chahine',
    locationAr: 'القاهرة',
    descriptionAr:
      'انطلقت شراكته الفنية التاريخية مع المخرج يوسف شاهين عبر فيلم وألبوم «حدوتة مصرية»، ليصبح صوته وحضوره التمثيلي جزءاً من ذاكرة السينما المصرية.',
    verification: 'documented',
    songId: 'hadootah-masreya',
  },
  {
    year: '1988',
    titleAr: 'مسرحية «الملك هو الملك» وميلاد لقب الكينج',
    titleEn: 'El-Malek Howwa El-Malek & "El King"',
    locationAr: 'مسرح القاهرة',
    descriptionAr:
      'تألق على المسرح في رائعة سعد الله ونوس «الملك هو الملك» من إخراج مراد منير، ومن هذا العمل ارتبط به لقبه الجماهيري الدائم «الكينج».',
    verification: 'documented',
  },
  {
    year: '1997–2001',
    titleAr: '«المصير» و«بكار» وجيل الألفية',
    titleEn: 'Destiny, Bakkar & A New Generation',
    locationAr: 'مصر والعالم العربي',
    descriptionAr:
      'جسّد دور المغني مروان في فيلم «المصير» مغنياً «علي صوتك بالغنا»، ورافق طفولة المصريين بصوته في تتر «بكار» (1998)، ثم حقق انتشاراً كاسحاً بألبومي «في عشق البنات» (2000) و«أنا قلبي مساكن شعبية» (2001).',
    verification: 'documented',
    songId: 'ali-soutak',
  },
  {
    year: '2026',
    exactDateAr: '21 ديسمبر 2026',
    titleAr: 'الرحيل وبقاء الصوت',
    titleEn: 'Passing & Enduring Legacy',
    locationAr: 'مدينة السادس من أكتوبر، مصر',
    descriptionAr:
      'رحل محمد منير في 21 ديسمبر 2026 عن عمر ناهز 72 عاماً، بعد مسيرة قاربت نصف قرن وأكثر من أربعين ألبوماً، تاركاً صوتاً حياً في ذاكرة أجيال متعاقبة.',
    verification: 'documented',
    songId: 'younes',
  },
];
