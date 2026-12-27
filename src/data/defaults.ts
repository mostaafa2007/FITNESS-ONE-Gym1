export interface WebsiteSettingsDoc {
  phone: string;
  whatsappNumber: string;
  whatsappEnabled: boolean;
  instagramUrl: string;
  googleMapsUrl: string;
  addressAr: string;
  addressEn: string;
  openingHoursAr: string;
  openingHoursEn: string;
  hoursNoteAr: string;
  hoursNoteEn: string;
  hoursConfirmed: boolean;
  heroHeadlineAr: string;
  heroHeadlineEn: string;
  heroSubtitleAr: string;
  heroSubtitleEn: string;
  seoTitleAr: string;
  seoTitleEn: string;
  seoDescAr: string;
  seoDescEn: string;
}

export interface MembershipPlanDoc {
  id: string;
  nameAr: string;
  nameEn: string;
  durationAr: string;
  durationEn: string;
  price: string;
  promoPrice: string;
  currency: string;
  descriptionAr: string;
  descriptionEn: string;
  benefitsAr: string[];
  benefitsEn: string[];
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface ServiceDoc {
  id: string;
  index: string;
  nameAr: string;
  nameEn: string;
  shortAr: string;
  shortEn: string;
  descriptionAr: string;
  descriptionEn: string;
  imageUrl: string;
  isActive: boolean;
  sortOrder: number;
}

export interface TrainerDoc {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  bioAr: string;
  bioEn: string;
  imageUrl: string;
  isVisible: boolean;
  sortOrder: number;
}

export type GalleryCategoryKey =
  | 'Gym Interior'
  | 'Cardio'
  | 'Strength'
  | 'Equipment'
  | 'Training'
  | 'Community';

export interface GalleryImageDoc {
  id: string;
  titleAr: string;
  titleEn: string;
  captionAr: string;
  captionEn: string;
  category: GalleryCategoryKey;
  imageUrl: string;
  isBranchPhoto: boolean;
  isHomeFeatured: boolean;
  sortOrder: number;
}

export interface PromotionDoc {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  badgeAr: string;
  badgeEn: string;
  isActive: boolean;
}

export interface InquiryDoc {
  id: string;
  refCode: string;
  fullName: string;
  phone: string;
  email: string;
  preferredLang: 'ar' | 'en';
  planId: string;
  planName: string;
  message: string;
  status: 'new' | 'pending' | 'contacted' | 'confirmed' | 'archived';
  internalNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessageDoc {
  id: string;
  refCode: string;
  fullName: string;
  phone: string;
  email: string;
  topic: string;
  preferredLang: 'ar' | 'en';
  message: string;
  status: 'new' | 'pending' | 'resolved' | 'archived';
  internalNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ActivityLogDoc {
  id: string;
  actorUid: string;
  actorEmail: string;
  action: string;
  targetType: string;
  targetId: string;
  summary: string;
  createdAt?: unknown;
}

export interface AdminRoleDoc {
  uid: string;
  email: string;
  role: 'super_admin' | 'admin' | 'editor';
  createdAt?: unknown;
}

export interface FirestoreCollectionCounts {
  settingsExists: boolean;
  plans: number;
  services: number;
  trainers: number;
  gallery: number;
  promotions: number;
  inquiries: number;
  messages: number;
  admins: number;
  logs: number;
}

export const UPLOADED_MEDIA = {
  dumbbells: '/assets/aistudio/__________2026-12-27_200816_b89ed9ee.png',
  cardio: '/assets/aistudio/__________2026-12-27_200801_2fa60294.png',
  facilitiesPromo: '/assets/aistudio/__________2026-12-27_200748_bfeaf416.png',
  trainingPromo: '/assets/aistudio/__________2026-12-27_200723_a466c303.png',
  fayisTransformation: '/assets/aistudio/__________2026-12-27_200655_c8e0311c.png',
  personalTraining: '/assets/aistudio/__________2026-12-27_200641_3a330411.png',
  redStrengthCorridor: '/assets/aistudio/__________2026-12-27_200613_76517de5.png',
  wallArtwork: '/assets/aistudio/__________2026-12-27_200526_963f2f84.png',
  memberCommunity: '/assets/aistudio/__________2026-12-27_200512_2cb234da.png',
  strengthBenches: '/assets/aistudio/__________2026-12-27_200707_6325f3fb.png',
} as const;

export const DEFAULT_SETTINGS: WebsiteSettingsDoc = {
  phone: '+974 3120 2666',
  whatsappNumber: '',
  whatsappEnabled: false,
  instagramUrl: 'https://www.instagram.com/fitnessone_qa/',
  googleMapsUrl: 'https://maps.app.goo.gl/zQouDYrsKZPDocfBA',
  addressAr: 'NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر',
  addressEn: 'NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar',
  openingHoursAr: 'مفتوح 24/7',
  openingHoursEn: 'OPEN 24/7',
  hoursNoteAr: 'موضح في المواد الترويجية المرفقة — يتطلب تأكيد الإدارة قبل النشر النهائي.',
  hoursNoteEn: 'Shown on supplied promotional material — requires management confirmation before publication.',
  hoursConfirmed: false,
  heroHeadlineAr: 'قوتك تبدأ من هنا.',
  heroHeadlineEn: 'YOUR FITNESS. YOUR POWER.',
  heroSubtitleAr: 'اكتشف بيئة تدريب متكاملة تساعدك على الوصول إلى أهدافك.',
  heroSubtitleEn: 'Discover a training environment designed to help you reach your fitness goals.',
  seoTitleAr: 'FITNESS ONE GYM – جيم في المنصورة الدوحة | قطر',
  seoTitleEn: 'FITNESS ONE GYM – Al Mansoura, Doha, Qatar',
  seoDescAr: 'اكتشف بيئة تدريب متكاملة في FITNESS ONE GYM — NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر.',
  seoDescEn: 'Complete training environment at FITNESS ONE GYM — NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar.',
};

export const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=25.2632821,51.5315228+(FITNESS+ONE+-+GYM,+Al+Mansoura)&z=17&ie=UTF8&output=embed';

export const DEFAULT_FACILITIES = [
  {
    id: 'strength-training',
    index: '01',
    icon: 'shield' as const,
    isTrainingZone: true,
    imageUrl: UPLOADED_MEDIA.redStrengthCorridor,
    nameAr: 'تدريب القوة',
    nameEn: 'Strength Training',
    descAr:
      'ممر أجهزة القوة الحمراء المحمّلة بالأوزان مع إضاءة طبيعية ومساحة منظمة للتمارين المركّبة وبناء القوة الأساسية.',
    descEn:
      'Dedicated plate-loaded red strength machines positioned along a daylit floor for compound pressing, pulling, and progressive strength work.',
  },
  {
    id: 'free-weights',
    index: '02',
    icon: 'dumbbell' as const,
    isTrainingZone: true,
    imageUrl: UPLOADED_MEDIA.dumbbells,
    nameAr: 'الأوزان الحرة',
    nameEn: 'Free Weights',
    descAr:
      'صفوف طويلة من الدمبلز أمام جدران المرايا مع مقاعد قابلة للتعديل للتحكم الدقيق في الأداء والتطور المستمر.',
    descEn:
      'Multi-tier dumbbell racks paired with adjustable flat, incline, and decline benches along full-length mirrors.',
  },
  {
    id: 'cardio-zone',
    index: '03',
    icon: 'activity' as const,
    isTrainingZone: true,
    imageUrl: UPLOADED_MEDIA.cardio,
    nameAr: 'منطقة الكارديو',
    nameEn: 'Cardio Zone',
    descAr:
      'صف متكامل من أجهزة الجري والدراجات الهوائية وجهاز التجديف ومنصات الستيب لرفع اللياقة والقدرة على التحمل.',
    descEn:
      'Commercial treadmill row alongside air bikes, recumbent bikes, rowing equipment, and aerobic step platforms.',
  },
  {
    id: 'gym-equipment',
    index: '04',
    icon: 'layers' as const,
    isTrainingZone: true,
    imageUrl: UPLOADED_MEDIA.strengthBenches,
    nameAr: 'أجهزة النادي',
    nameEn: 'Gym Equipment',
    descAr:
      'محطات ضغط أولمبية، أبراج كوابل وسحب علوي، وأوزان حديدية متنوعة تغطي جميع مجموعات العضلات.',
    descEn:
      'Barbell bench press stations, cable pulldown towers, Olympic plates, and ergonomic machines covering every major muscle group.',
  },
  {
    id: 'parking',
    index: '05',
    icon: 'car' as const,
    isTrainingZone: false,
    nameAr: 'مواقف السيارات',
    nameEn: 'Parking',
    descAr: 'مواقف سيارات متوفرة لراحة الأعضاء في NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر.',
    descEn: 'Parking access listed on supplied branch materials at NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar.',
  },
  {
    id: 'free-wifi',
    index: '06',
    icon: 'wifi' as const,
    isTrainingZone: false,
    nameAr: 'واي فاي مجاني',
    nameEn: 'Free Wi-Fi',
    descAr: 'اتصال إنترنت مجاني داخل النادي لمتابعة خطط التمرين وتسجيل الأوزان.',
    descEn: 'Complimentary Wi-Fi inside the club for tracking workouts and streaming audio.',
  },
  {
    id: 'lockers',
    index: '07',
    icon: 'lock' as const,
    isTrainingZone: false,
    nameAr: 'الخزائن',
    nameEn: 'Lockers',
    descAr: 'خزائن مخصصة لحفظ الأغراض الشخصية بأمان أثناء التمرين.',
    descEn: 'Member lockers to keep personal items stored securely while training.',
  },
  {
    id: 'changing-room',
    index: '08',
    icon: 'shirt' as const,
    isTrainingZone: false,
    nameAr: 'غرفة تبديل الملابس',
    nameEn: 'Changing Room',
    descAr: 'غرفة تبديل ملابس داخلية متاحة للأعضاء قبل التمرين وبعده.',
    descEn: 'On-site changing room listed in official FITNESS ONE promotional material.',
  },
  {
    id: 'shower',
    index: '09',
    icon: 'droplets' as const,
    isTrainingZone: false,
    nameAr: 'الاستحمام',
    nameEn: 'Shower',
    descAr: 'مرافق استحمام متاحة بعد الحصص التدريبية لإكمال يومك بانتعاش.',
    descEn: 'Shower facilities available on site after strength and cardio sessions.',
  },
];

export const DEFAULT_SERVICES: ServiceDoc[] = [
  {
    id: 'cardio-training',
    index: '01',
    nameAr: 'تدريب الكارديو',
    nameEn: 'Cardio Training',
    shortAr: 'رفع اللياقة القلبية والتحمل على أجهزة الجري والدراجات والتجديف.',
    shortEn: 'Build cardiovascular stamina on treadmills, bikes, and rowing machines.',
    descriptionAr:
      'برامج كارديو متنوعة بين المشي المائل، الجري المتقطع، التجديف، والدراجات لدعم التحمل وحرق السعرات بشكل متوازن.',
    descriptionEn:
      'Structured endurance and interval conditioning across our treadmills, air bikes, recumbent bikes, and rowing equipment.',
    imageUrl: UPLOADED_MEDIA.cardio,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 'crossfit-friendly',
    index: '02',
    nameAr: 'مناسب للكروس فيت',
    nameEn: 'CrossFit Friendly',
    shortAr: 'بيئة تدريب وظيفية تدعم الدوائر عالية الكثافة والحركة الرياضية.',
    shortEn: 'Functional floor space suited for dynamic circuits and athletic conditioning.',
    descriptionAr:
      'مساحة عملية تتيح تنفيذ تمارين الدوائر الوظيفية متعددة المفاصل ورفع اللياقة العامة بكفاءة وأمان.',
    descriptionEn:
      'Perform multi-joint conditioning drills and varied high-intensity workouts inside a space designed to support functional routines.',
    imageUrl: UPLOADED_MEDIA.redStrengthCorridor,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 'resistance-training',
    index: '03',
    nameAr: 'تدريب المقاومة',
    nameEn: 'Resistance Training',
    shortAr: 'شد عضلي متوازن باستخدام الكوابل والأجهزة المحمّلة بالأوزان.',
    shortEn: 'Controlled tension work using cables, rigs, and plate-loaded machines.',
    descriptionAr:
      'تطوير التناسق العضلي وثبات المفاصل عبر مقاومة مستمرة باستخدام أبراج الكوابل والأجهزة الميكانيكية.',
    descriptionEn:
      'Develop muscular balance and joint stability through constant-tension cable work and fixed resistance equipment.',
    imageUrl: UPLOADED_MEDIA.strengthBenches,
    isActive: true,
    sortOrder: 3,
  },
  {
    id: 'personal-training',
    index: '04',
    nameAr: 'التدريب الشخصي',
    nameEn: 'Personal Training',
    shortAr: 'إشراف مباشر يركز على الأداء الصحيح قبل زيادة الأوزان.',
    shortEn: 'Hands-on coaching emphasizing proper technique before adding weight.',
    descriptionAr:
      'جلسات موجهة تساعدك على إتقان التكنيك السليم، اختيار الأوزان المناسبة، والالتزام بخطة متدرجة تناسب أهدافك.',
    descriptionEn:
      'Work directly with on-floor trainers to master exercise form, pace progression, and stay accountable to your goals.',
    imageUrl: UPLOADED_MEDIA.personalTraining,
    isActive: true,
    sortOrder: 4,
  },
  {
    id: 'diet-nutrition',
    index: '05',
    nameAr: 'الحمية والتغذية',
    nameEn: 'Diet & Nutrition',
    shortAr: 'توجيه غذائي عملي يدعم الاستشفاء وأداء التمرين اليومي.',
    shortEn: 'Practical nutrition guidance aligned with training volume and recovery.',
    descriptionAr:
      'إرشادات غذائية واضحة تركز على توازن البروتين والسعرات والوجبات المستدامة لتتناسب مع روتين الحياة في الدوحة.',
    descriptionEn:
      'Straightforward eating habits covering protein balance, workout fueling, and sustainable meal structure for daily life in Doha.',
    imageUrl: UPLOADED_MEDIA.fayisTransformation,
    isActive: true,
    sortOrder: 5,
  },
  {
    id: 'weight-control',
    index: '06',
    nameAr: 'التحكم بالوزن',
    nameEn: 'Weight Control',
    shortAr: 'خطط متوازنة لإدارة الوزن وتطوير التركيب الجسمي بثبات.',
    shortEn: 'Balanced fat-loss and body composition support without guesswork.',
    descriptionAr:
      'دمج ذكي بين تمارين المقاومة والكارديو والتغذية المتزنة للوصول إلى وزن صحي والحفاظ على النتائج.',
    descriptionEn:
      'Combine progressive strength sessions, measurable cardio output, and consistent nutrition habits to manage bodyweight safely.',
    imageUrl: UPLOADED_MEDIA.trainingPromo,
    isActive: true,
    sortOrder: 6,
  },
  {
    id: 'group-training',
    index: '07',
    nameAr: 'التدريب الجماعي',
    nameEn: 'Group Training',
    shortAr: 'حماس جماعي والتزام أسبوعي داخل بيئة مشجعة.',
    shortEn: 'Shared momentum and accountability inside energetic sessions.',
    descriptionAr:
      'تمارين مشتركة تعزز الاستمرارية والانضباط وتمنحك دافعاً إضافياً للوصول إلى أفضل أداء في كل حصة.',
    descriptionEn:
      'Train alongside fellow members with structured sessions that add energy, consistency, and friendly motivation to your week.',
    imageUrl: UPLOADED_MEDIA.memberCommunity,
    isActive: true,
    sortOrder: 7,
  },
  {
    id: 'strength-training',
    index: '08',
    nameAr: 'تدريب القوة',
    nameEn: 'Strength Training',
    shortAr: 'بناء القوة الأساسية عبر التمارين المركّبة والأوزان الثقيلة.',
    shortEn: 'Compound pressing, pulling, and foundational strength progression.',
    descriptionAr:
      'مقاعد ضغط وأجهزة قوة متينة مصممة لدعم التطور التدريجي في الأوزان ورفع القدرة البدنية الكاملة.',
    descriptionEn:
      'Build real foundational force output using Olympic pressing benches, heavy cable rigs, and plate-loaded strength machines.',
    imageUrl: UPLOADED_MEDIA.redStrengthCorridor,
    isActive: true,
    sortOrder: 8,
  },
  {
    id: 'weight-training',
    index: '09',
    nameAr: 'رفع الأثقال',
    nameEn: 'Weight Training',
    shortAr: 'تشكيلة كاملة من الدمبلز والمقاعد لمختلف مستويات الخبرة.',
    shortEn: 'Full-spectrum dumbbell and barbell training for every experience level.',
    descriptionAr:
      'أوزان حرة متنوعة تغطي جداول التمرين الكلاسيكية لبناء العضلات وتحسين التناسق واللياقة الشاملة.',
    descriptionEn:
      'From foundational dumbbell work to structured split routines, our racks and benches provide the space to lift with precision.',
    imageUrl: UPLOADED_MEDIA.dumbbells,
    isActive: true,
    sortOrder: 9,
  },
];

export const DEFAULT_PLANS: MembershipPlanDoc[] = [
  {
    id: 'monthly',
    nameAr: 'العضوية الشهرية',
    nameEn: 'Standard Monthly',
    durationAr: 'شهر واحد',
    durationEn: '1 Month',
    price: '',
    promoPrice: '',
    currency: 'QAR',
    descriptionAr: 'دخول مرن لمدة شهر واحد إلى صالة الأوزان الحرة والقوة والكارديو.',
    descriptionEn: 'Flexible single-month access to strength, free weights, and cardio zones.',
    benefitsAr: [
      'الدخول الكامل لصالة الأوزان الحرة والقوة',
      'استخدام منطقة الكارديو بالكامل',
      'غرفة التبديل والاستحمام والخزائن',
      'مواقف السيارات وواي فاي مجاني',
    ],
    benefitsEn: [
      'Full Free Weights & Strength Zone access',
      'Complete Cardio Zone access',
      'Changing Room, Shower & Lockers',
      'Parking & Free Wi-Fi included',
    ],
    isFeatured: false,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 'quarterly',
    nameAr: 'باقة الالتزام',
    nameEn: 'Commitment Plan',
    durationAr: '3 أشهر',
    durationEn: '3 Months',
    price: '',
    promoPrice: '',
    currency: 'QAR',
    descriptionAr: 'مصممة لبناء روتين تدريبي ثابت وتحقيق تطور ملموس خلال ربع سنة.',
    descriptionEn: 'Built for consistent training habits and measurable progression.',
    benefitsAr: [
      'جميع مزايا العضوية الشهرية والمرافق',
      'مناسبة لأهداف القوة والتحكم بالوزن',
      'توفر مدربين على مدار الساعة (حسب التأكيد)',
      'أولوية الاستفسار عن التدريب الشخصي',
    ],
    benefitsEn: [
      'All Standard Monthly floor access & amenities',
      'Ideal block for Strength & Weight Control',
      '24h On-Floor Trainers (pending confirmation)',
      'Priority Personal Training consultation inquiry',
    ],
    isFeatured: true,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 'annual',
    nameAr: 'العضوية السنوية',
    nameEn: 'Full-Year Membership',
    durationAr: '12 شهراً',
    durationEn: '12 Months',
    price: '',
    promoPrice: '',
    currency: 'QAR',
    descriptionAr: 'بيت تدريبك الدائم طوال العام في المنصورة، طريق الدائري الثالث.',
    descriptionEn: 'Year-round training access at our Al Mansoura, C Ring Road branch.',
    benefitsAr: [
      'دخول غير محدود للمرافق طوال السنة',
      'الأوزان الحرة والقوة والكارديو',
      'مرافق الاستحمام والخزائن والمواقف',
      'واي فاي مجاني للأعضاء',
    ],
    benefitsEn: [
      'Uninterrupted year-round facility access',
      'Strength, Cardio & Free-Weight Zones',
      'Shower, Lockers, Changing Room & Parking',
      'Complimentary member Wi-Fi',
    ],
    isFeatured: false,
    isActive: true,
    sortOrder: 3,
  },
];

export const DEFAULT_GALLERY: GalleryImageDoc[] = [
  {
    id: 'gal-red-corridor',
    titleAr: 'ممر أجهزة القوة الحمراء',
    titleEn: 'Plate-Loaded Strength Corridor',
    captionAr: 'ممر واسع بإضاءة طبيعية يضم أجهزة قوة حمراء متينة ويؤدي مباشرة إلى منطقة الكارديو.',
    captionEn: 'Daylit training aisle lined with heavy-duty red plate-loaded machines leading toward cardio.',
    category: 'Gym Interior',
    imageUrl: UPLOADED_MEDIA.redStrengthCorridor,
    isBranchPhoto: true,
    isHomeFeatured: true,
    sortOrder: 1,
  },
  {
    id: 'gal-dumbbells',
    titleAr: 'منطقة الأوزان الحرة والدمبلز',
    titleEn: 'Free Weights & Dumbbell Zone',
    captionAr: 'صفوف كاملة من الدمبلز أمام المرايا مع مقاعد تدريب قابلة للتعديل.',
    captionEn: 'Multi-tier dumbbell racks paired with adjustable benches and mirrored walls.',
    category: 'Strength',
    imageUrl: UPLOADED_MEDIA.dumbbells,
    isBranchPhoto: true,
    isHomeFeatured: true,
    sortOrder: 2,
  },
  {
    id: 'gal-cardio',
    titleAr: 'صالة الكارديو والتكييف البدني',
    titleEn: 'Cardio Conditioning Floor',
    captionAr: 'أجهزة جري ودراجات وتجديف ومنصات ستيب لتمارين اللياقة والتحمل.',
    captionEn: 'Row of treadmills alongside air bikes, rowing equipment, and aerobic steps.',
    category: 'Cardio',
    imageUrl: UPLOADED_MEDIA.cardio,
    isBranchPhoto: true,
    isHomeFeatured: true,
    sortOrder: 3,
  },
  {
    id: 'gal-benches',
    titleAr: 'مقاعد الضغط والأوزان',
    titleEn: 'Press Benches & Barbell Stations',
    captionAr: 'محطات ضغط مسطحة ومائلة مجهزة بأرضيات مطاطية للثبات والأمان.',
    captionEn: 'Flat, incline, and decline pressing stations set across protective rubber flooring.',
    category: 'Equipment',
    imageUrl: UPLOADED_MEDIA.strengthBenches,
    isBranchPhoto: true,
    isHomeFeatured: true,
    sortOrder: 4,
  },
  {
    id: 'gal-personal-training',
    titleAr: 'التكنيك قبل الأوزان',
    titleEn: 'Form Before Weight Coaching',
    captionAr: 'توجيه مباشر أثناء التمرين لإتقان الحركة الصحيحة قبل زيادة الحمل.',
    captionEn: 'Hands-on trainer guidance focused on proper cable mechanics before increasing load.',
    category: 'Training',
    imageUrl: UPLOADED_MEDIA.personalTraining,
    isBranchPhoto: false,
    isHomeFeatured: true,
    sortOrder: 5,
  },
  {
    id: 'gal-artwork',
    titleAr: 'جدارية النادي الفنية',
    titleEn: 'Signature Gym Wall Mural',
    captionAr: 'عمل فني أصلي على جدار النادي يعكس طاقة وهوية FITNESS ONE.',
    captionEn: 'Original bodybuilding mural anchoring the atmosphere inside Al Mansoura.',
    category: 'Gym Interior',
    imageUrl: UPLOADED_MEDIA.wallArtwork,
    isBranchPhoto: true,
    isHomeFeatured: false,
    sortOrder: 6,
  },
  {
    id: 'gal-community',
    titleAr: 'من مجتمع FITNESS ONE',
    titleEn: 'Inside the Community',
    captionAr: 'صورة حقيقية لأعضاء النادي بجانب جهاز السحب والكوابل.',
    captionEn: 'Real members capturing their training session beside the cable pulldown tower.',
    category: 'Community',
    imageUrl: UPLOADED_MEDIA.memberCommunity,
    isBranchPhoto: true,
    isHomeFeatured: false,
    sortOrder: 7,
  },
  {
    id: 'gal-fayis',
    titleAr: 'قصة تحول كوتش فايس',
    titleEn: 'Coach FAYIS Transformation',
    captionAr: 'المادة المرفقة لتحول كوتش فايس: قبل 72 كجم — بعد 59 كجم.',
    captionEn: 'Supplied transformation showcase: BEFORE 72 KG — AFTER 59 KG.',
    category: 'Community',
    imageUrl: UPLOADED_MEDIA.fayisTransformation,
    isBranchPhoto: false,
    isHomeFeatured: false,
    sortOrder: 8,
  },
  {
    id: 'gal-training-promo',
    titleAr: 'ملصق التخصصات التدريبية',
    titleEn: 'Training Disciplines Overview',
    captionAr: 'تصميم ترويجي أصلي يوضح التمارين المتاحة في النادي.',
    captionEn: 'Original promotional graphic illustrating core training disciplines.',
    category: 'Training',
    imageUrl: UPLOADED_MEDIA.trainingPromo,
    isBranchPhoto: false,
    isHomeFeatured: false,
    sortOrder: 9,
  },
  {
    id: 'gal-facilities-promo',
    titleAr: 'دليل المرافق والخدمات الرسمي',
    titleEn: 'Official Facilities & Services Guide',
    captionAr: 'المرجع الترويجي الأصلي للمرافق والخدمات ووقت الدوام المعلن 24/7.',
    captionEn: 'Official supplied promo listing amenities, services, and advertised 24/7 access.',
    category: 'Equipment',
    imageUrl: UPLOADED_MEDIA.facilitiesPromo,
    isBranchPhoto: false,
    isHomeFeatured: false,
    sortOrder: 10,
  },
];

export const DEFAULT_TRAINERS: TrainerDoc[] = [
  {
    id: 'coach-fayis',
    nameAr: 'كوتش فايس',
    nameEn: 'Coach FAYIS',
    roleAr: 'مدرب (موثق في المواد المرفقة)',
    roleEn: 'Coach (Featured in Supplied Material)',
    bioAr: 'مذكور في قصة التحول الرسمية المرفقة من FITNESS ONE (قبل: 72 كجم | بعد: 59 كجم).',
    bioEn: 'Featured in the official supplied FITNESS ONE transformation visual (BEFORE: 72 KG | AFTER: 59 KG).',
    imageUrl: UPLOADED_MEDIA.fayisTransformation,
    isVisible: true,
    sortOrder: 1,
  },
];

export const GALLERY_CATEGORIES: { key: 'All' | GalleryCategoryKey; labelAr: string; labelEn: string }[] = [
  { key: 'All', labelAr: 'الكل', labelEn: 'All' },
  { key: 'Gym Interior', labelAr: 'داخل النادي', labelEn: 'Gym Interior' },
  { key: 'Cardio', labelAr: 'الكارديو', labelEn: 'Cardio' },
  { key: 'Strength', labelAr: 'القوة', labelEn: 'Strength' },
  { key: 'Equipment', labelAr: 'الأجهزة', labelEn: 'Equipment' },
  { key: 'Training', labelAr: 'التدريب', labelEn: 'Training' },
  { key: 'Community', labelAr: 'المجتمع', labelEn: 'Community' },
];

export function buildWhatsAppHref(
  whatsappNumber: string,
  lang: 'ar' | 'en',
  customMessage?: string
): string | null {
  const digits = whatsappNumber.replace(/[^\d]/g, '');
  if (!digits || digits.length < 7) return null;
  const fallback =
    lang === 'ar'
      ? 'مرحباً FITNESS ONE، أريد معرفة المزيد عن الاشتراكات.'
      : 'Hello FITNESS ONE, I would like to know more about your memberships.';
  return `https://wa.me/${digits}?text=${encodeURIComponent(customMessage || fallback)}`;
}
