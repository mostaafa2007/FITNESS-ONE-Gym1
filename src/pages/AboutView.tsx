import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { useApp } from '../context/AppContext';
import { DEFAULT_FACILITIES, UPLOADED_MEDIA } from '../data/defaults';

export function AboutView() {
  const { lang, isRtl, navigate } = useApp();
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const pillars = [
    {
      index: '01',
      titleAr: 'فلسفتنا التدريبية',
      titleEn: 'Our Philosophy',
      bodyAr: 'الأداء الصحيح والاستمرارية هما الأساس قبل رفع الأوزان، لبناء قوة حقيقية تدوم طويلاً.',
      bodyEn: 'Proper technique and steady consistency come before heavier weights, building lasting strength.',
    },
    {
      index: '02',
      titleAr: 'بيئة التدريب',
      titleEn: 'Our Training Environment',
      bodyAr: 'صالة منظمة بألوان الأسود والأصفر والأحمر، تضم إضاءة طبيعية، جداريات تحفيزية، وأرضيات مخصصة لرفع الأثقال.',
      bodyEn: 'A bold training floor featuring natural daylight, motivational murals, mirrors, and rubberized lifting areas.',
    },
    {
      index: '03',
      titleAr: 'خدماتنا المتكاملة',
      titleEn: 'Our Services',
      bodyAr: 'تسع تخصصات تدريبية تشمل الكارديو والقوة والمقاومة والتدريب الشخصي والتغذية والتحكم بالوزن.',
      bodyEn: 'Nine core disciplines spanning cardio, strength, resistance, personal training, nutrition, and weight control.',
    },
    {
      index: '04',
      titleAr: 'التزامنا تجاه الأعضاء',
      titleEn: 'Commitment to Members',
      bodyAr: 'معلومات شفافة وواضحة ومرافق عملية تشمل المواقف والواي فاي والخزائن وغرف التبديل والاستحمام.',
      bodyEn: 'Clear communication paired with practical amenities including parking, Wi-Fi, lockers, changing room, and shower.',
    },
  ];

  return (
    <div className="bg-[#080808]">
      <PageHeader
        pageLabelAr="عن النادي"
        pageLabelEn="About Us"
        headlineAr="قوتك."
        headlineEn="YOUR FITNESS."
        highlightAr="طاقتك. مكانك."
        highlightEn="YOUR ONE."
        subtitleAr="تعرف على فلسفة FITNESS ONE GYM وبيئة التدريب والخدمات المتوفرة في المنصورة، الدوحة دون أي مبالغات أو تواريخ تأسيس مختلقة."
        subtitleEn="An honest look at FITNESS ONE GYM in Al Mansoura, Doha — our philosophy, floor environment, services, and commitment to members."
      />

      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              {lang === 'ar' ? 'لماذا تختار FITNESS ONE؟' : 'WHY CHOOSE FITNESS ONE?'}
            </h2>
            <p className="text-base text-[#D8D8D8] leading-relaxed">
              {lang === 'ar'
                ? 'يقع FITNESS ONE GYM في NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر، ويقدم مساحة تدريبية متوازنة تناسب المبتدئين وأصحاب الخبرة على حد سواء.'
                : 'Situated at NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar, FITNESS ONE GYM provides a balanced training space welcoming both beginners and dedicated lifters.'}
            </p>
            <p className="text-base text-[#D8D8D8] leading-relaxed">
              {lang === 'ar'
                ? 'نلتزم بنشر الصور الحقيقية والمرافق الموثقة فقط دون اختلاق جوائز أو سنوات تأسيس أو إنجازات غير مؤكدة.'
                : 'We present only authentic branch photography and verified facility details — never invented founding years, awards, or unverified claims.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('facilities')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133] min-h-[44px]"
            >
              <span>{lang === 'ar' ? 'استكشف المرافق' : 'Explore Facilities'}</span>
              <Arrow className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6">
            <MediaImage
              src={UPLOADED_MEDIA.wallArtwork}
              alt={lang === 'ar' ? 'جدارية النادي الأصلية' : 'Original gym wall mural'}
              className="aspect-square w-full border border-white/10"
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#0D0D0D] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 border-t border-s border-white/10">
          {pillars.map((p) => (
            <div key={p.index} className="p-8 sm:p-10 bg-[#111111] border-e border-b border-white/10 space-y-3">
              <span className="font-mono text-xs text-[#FFC400] ltr-inline">{p.index}.</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {lang === 'ar' ? p.titleAr : p.titleEn}
              </h3>
              <p className="text-sm sm:text-base text-[#D8D8D8] leading-relaxed">
                {lang === 'ar' ? p.bodyAr : p.bodyEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <div className="md:col-span-5">
            <MediaImage
              src={UPLOADED_MEDIA.memberCommunity}
              alt={lang === 'ar' ? 'أعضاء النادي داخل الصالة' : 'Members inside FITNESS ONE GYM'}
              preserveFull
              className="h-full min-h-[360px] border border-white/10"
            />
          </div>
          <div className="md:col-span-7 flex flex-col gap-6">
            <MediaImage
              src={UPLOADED_MEDIA.dumbbells}
              alt={lang === 'ar' ? 'منطقة الدمبلز والأوزان الحرة' : 'Dumbbell and free-weight floor'}
              className="aspect-[16/10] border border-white/10"
            />
            <div className="p-6 bg-[#111111] border border-white/10 space-y-2">
              <h3 className="font-display text-2xl font-bold text-white">
                {lang === 'ar' ? 'المرافق المعتمدة' : 'Confirmed Branch Facilities'}
              </h3>
              <p className="text-sm text-[#D8D8D8] leading-relaxed">
                {DEFAULT_FACILITIES.map((f) => (lang === 'ar' ? f.nameAr : f.nameEn)).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
