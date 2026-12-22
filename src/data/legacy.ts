export interface AttributedQuote {
  id: string;
  quoteAr: string;
  attributionAr: string;
  themeAr: string;
}

export interface LegacyPillar {
  number: string;
  titleAr: string;
  bodyAr: string;
  accent: 'ochre' | 'palm' | 'clay';
}

export const ATTRIBUTED_QUOTES: AttributedQuote[] = [
  {
    id: 'quote-identity',
    quoteAr: 'الفن الذي لا يحمل هوية وجذوراً لا يبقى، وأي فن حقيقي يحتاج إلى نضال.',
    attributionAr: 'محمد منير',
    themeAr: 'الهوية والجذور',
  },
  {
    id: 'quote-nubia',
    quoteAr:
      'أهل النوبة شعب بيحب الفن جداً، ومبيحبش التطرف، بيحب الإنعاش والبهجة ومبيحبش الكآبة.',
    attributionAr: 'محمد منير',
    themeAr: 'النوبة والبهجة',
  },
  {
    id: 'quote-words',
    quoteAr:
      'أحب عملي وأؤمن بما أفعله؛ أحياناً أقضي سنوات أبحث عن الكلمات المناسبة واللحن المناسب.. اختيار الكلمات مسؤولية.',
    attributionAr: 'محمد منير',
    themeAr: 'مسؤولية الكلمة',
  },
  {
    id: 'quote-egypt',
    quoteAr: 'أنا مقدرش أبعد عن مصر كتير.. وأحلم بحلم قومي واحد يجمع المصريين.',
    attributionAr: 'محمد منير',
    themeAr: 'الوطن والانتماء',
  },
];

export const LEGACY_PILLARS: LegacyPillar[] = [
  {
    number: '٠١',
    titleAr: 'النوبة في قلب الخريطة الثقافية',
    bodyAr:
      'لم يتعامل منير مع التراث النوبي كزينة عابرة، بل قدّمه بلغة موسيقية عالمية جعلت السلم الخماسي والإيقاع الجنوبي جزءاً أصيلاً من وجدان كل بيت مصري.',
    accent: 'palm',
  },
  {
    number: '٠٢',
    titleAr: 'صوت الشارع والحرية',
    bodyAr:
      'بين قصائد عبد الرحيم منصور وفؤاد حداد وكوثر مصطفى والأبنودي، صاغ منير غناءً ينحاز للإنسان البسيط، وللحق في الفرح والحب والحرية.',
    accent: 'clay',
  },
  {
    number: '٠٣',
    titleAr: 'جسر حيّ بين الأجيال',
    bodyAr:
      'من جيل «شبابيك» في الثمانينيات، إلى أطفال «بكار» في التسعينيات، إلى شباب الألفية؛ بقي صوته مساحة لقاء نادرة لا تعرف حاجز العمر.',
    accent: 'ochre',
  },
];
