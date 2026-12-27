export type Lang = 'ar' | 'en';

export type PageRoute =
  | 'home'
  | 'about'
  | 'facilities'
  | 'services'
  | 'personal-training'
  | 'transformations'
  | 'gallery'
  | 'memberships'
  | 'contact'
  | 'admin';

export interface RouteDefinition {
  id: PageRoute;
  slug: string;
  labelAr: string;
  labelEn: string;
  seoTitleAr: string;
  seoTitleEn: string;
  seoDescAr: string;
  seoDescEn: string;
}

export const PUBLIC_ROUTES: RouteDefinition[] = [
  {
    id: 'home',
    slug: '',
    labelAr: 'الرئيسية',
    labelEn: 'Home',
    seoTitleAr: 'FITNESS ONE GYM – جيم في المنصورة الدوحة | قطر',
    seoTitleEn: 'FITNESS ONE GYM – Al Mansoura, Doha, Qatar',
    seoDescAr:
      'قوتك تبدأ من هنا. اكتشف بيئة تدريب متكاملة في FITNESS ONE GYM — NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر.',
    seoDescEn:
      'Discover a complete training environment at FITNESS ONE GYM — NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar.',
  },
  {
    id: 'about',
    slug: 'about',
    labelAr: 'عن النادي',
    labelEn: 'About',
    seoTitleAr: 'عن FITNESS ONE GYM – نادي رياضي في الدوحة',
    seoTitleEn: 'About Us – FITNESS ONE GYM Doha',
    seoDescAr:
      'تعرف على فلسفة التدريب وبيئة التمرين والخدمات المتوفرة في FITNESS ONE GYM بالمنصورة، الدوحة.',
    seoDescEn:
      'Learn about our training philosophy, environment, services, and commitment to members at FITNESS ONE GYM Doha.',
  },
  {
    id: 'facilities',
    slug: 'facilities',
    labelAr: 'المرافق',
    labelEn: 'Facilities',
    seoTitleAr: 'مرافق النادي – FITNESS ONE GYM المنصورة الدوحة',
    seoTitleEn: 'Facilities – FITNESS ONE GYM Al Mansoura Doha',
    seoDescAr:
      'تدريب القوة، الأوزان الحرة، منطقة الكارديو، أجهزة الجيم، المواقف، واي فاي مجاني، الخزائن، غرفة التبديل والاستحمام.',
    seoDescEn:
      'Strength training, free weights, cardio zone, gym equipment, parking, free Wi-Fi, lockers, changing room, and shower.',
  },
  {
    id: 'services',
    slug: 'services',
    labelAr: 'الخدمات',
    labelEn: 'Services',
    seoTitleAr: 'خدمات التدريب – FITNESS ONE GYM الدوحة',
    seoTitleEn: 'Training Services – FITNESS ONE GYM Doha',
    seoDescAr:
      'تسع خدمات تدريبية تشمل الكارديو، كروس فيت فريندلي، المقاومة، التدريب الشخصي، التغذية، التحكم بالوزن، والتدريب الجماعي والقوة والأوزان.',
    seoDescEn:
      'Nine core services including Cardio, CrossFit Friendly, Resistance, Personal Training, Diet & Nutrition, Weight Control, Group, Strength, and Weight Training.',
  },
  {
    id: 'personal-training',
    slug: 'personal-training',
    labelAr: 'التدريب الشخصي',
    labelEn: 'Personal Training',
    seoTitleAr: 'التدريب الشخصي في الدوحة – FITNESS ONE GYM',
    seoTitleEn: 'Personal Training Doha – FITNESS ONE GYM',
    seoDescAr:
      'جلسات تدريب بإشراف مدرب تركز على إتقان التكنيك الصحيح وتحقيق أهدافك في FITNESS ONE GYM الدوحة.',
    seoDescEn:
      'Trainer-assisted sessions focused on proper technique, guidance, and fitness goals at FITNESS ONE GYM Doha.',
  },
  {
    id: 'transformations',
    slug: 'transformations',
    labelAr: 'قصص التحول',
    labelEn: 'Transformations',
    seoTitleAr: 'قصص التحول – كوتش فايس | FITNESS ONE GYM',
    seoTitleEn: 'Transformations – Coach FAYIS | FITNESS ONE GYM',
    seoDescAr:
      'قصة تحول كوتش فايس الموثقة في FITNESS ONE GYM: قبل 72 كجم، بعد 59 كجم.',
    seoDescEn:
      'Documented transformation from Coach FAYIS at FITNESS ONE GYM: BEFORE 72 KG, AFTER 59 KG.',
  },
  {
    id: 'gallery',
    slug: 'gallery',
    labelAr: 'المعرض',
    labelEn: 'Gallery',
    seoTitleAr: 'معرض الصور – FITNESS ONE GYM المنصورة الدوحة',
    seoTitleEn: 'Photo Gallery – FITNESS ONE GYM Doha',
    seoDescAr:
      'صور حقيقية لفرع FITNESS ONE GYM في المنصورة، الدوحة: أجهزة القوة، الكارديو، الأوزان الحرة، الجداريات، والمجتمع.',
    seoDescEn:
      'Real photographs of FITNESS ONE GYM in Al Mansoura, Doha: strength machines, cardio floor, free weights, artwork, and community.',
  },
  {
    id: 'memberships',
    slug: 'memberships',
    labelAr: 'الاشتراكات',
    labelEn: 'Memberships',
    seoTitleAr: 'خطط الاشتراك – FITNESS ONE GYM الدوحة',
    seoTitleEn: 'Memberships – FITNESS ONE GYM Doha',
    seoDescAr:
      'تواصل معنا للاستفسار عن باقات الاشتراك الحالية في FITNESS ONE GYM بمنطقة المنصورة، الدوحة.',
    seoDescEn:
      'Explore editable membership plans and submit an inquiry directly to FITNESS ONE GYM in Al Mansoura, Doha.',
  },
  {
    id: 'contact',
    slug: 'contact',
    labelAr: 'تواصل معنا',
    labelEn: 'Contact',
    seoTitleAr: 'اتصل بنا والموقع – FITNESS ONE GYM المنصورة الدوحة',
    seoTitleEn: 'Contact & Location – FITNESS ONE GYM Doha',
    seoDescAr:
      'قم بزيارة FITNESS ONE GYM — NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر. هاتف +974 3120 2666.',
    seoDescEn:
      'Visit FITNESS ONE GYM — NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar. Phone +974 3120 2666.',
  },
];

export const HEADER_NAV_IDS: PageRoute[] = [
  'facilities',
  'services',
  'transformations',
  'gallery',
  'memberships',
];

export function getRouteDef(id: PageRoute): RouteDefinition {
  return PUBLIC_ROUTES.find((r) => r.id === id) ?? PUBLIC_ROUTES[0];
}

export function buildRouteHash(lang: Lang, route: PageRoute): string {
  if (route === 'admin') return '#/admin';
  const def = getRouteDef(route);
  return def.slug ? `#/${lang}/${def.slug}` : `#/${lang}`;
}

export function parseLocationHash(
  hash: string,
  fallbackLang: Lang = 'ar'
): { lang: Lang; route: PageRoute } {
  const clean = hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if (!clean) {
    return { lang: fallbackLang, route: 'home' };
  }
  const parts = clean.split('/').filter(Boolean);
  if (parts[0] === 'admin') {
    return { lang: fallbackLang, route: 'admin' };
  }
  let lang: Lang = fallbackLang;
  let slug = '';
  if (parts[0] === 'ar' || parts[0] === 'en') {
    lang = parts[0];
    slug = parts[1] || '';
  } else {
    slug = parts[0];
  }

  // Support legacy slug alias
  if (slug === 'membership') slug = 'memberships';

  const matched = PUBLIC_ROUTES.find((r) => r.slug === slug || r.id === slug);
  return { lang, route: matched ? matched.id : 'home' };
}
