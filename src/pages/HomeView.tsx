import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DEFAULT_FACILITIES,
  GOOGLE_MAPS_EMBED_URL,
  UPLOADED_MEDIA,
  buildWhatsAppHref,
  type GalleryImageDoc,
} from '../data/defaults';
import { BrandLogo } from '../components/BrandLogo';
import { MediaImage } from '../components/MediaImage';

interface HomeViewProps {
  onInspect: (item: GalleryImageDoc, list?: GalleryImageDoc[]) => void;
}

export function HomeView({ onInspect }: HomeViewProps) {
  const { lang, isRtl, navigate, settings, services, gallery, promotions } = useApp();
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const activePromos = promotions.filter((p) => p.isActive);
  const featuredFacilities = DEFAULT_FACILITIES.slice(0, 4);
  const previewServices = services.filter((s) => s.isActive).slice(0, 6);
  const homeGallery = gallery.slice(0, 6);

  const waHref = settings.whatsappEnabled
    ? buildWhatsAppHref(settings.whatsappNumber, lang)
    : null;

  const scrollToExplore = () => {
    document.getElementById('home-facilities')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#080808]">
        <div className="absolute inset-0">
          <img
            src={UPLOADED_MEDIA.redStrengthCorridor}
            alt={
              lang === 'ar'
                ? 'صالة أجهزة القوة الحمراء داخل FITNESS ONE GYM في المنصورة الدوحة'
                : 'FITNESS ONE GYM interior corridor with red strength equipment in Al Mansoura, Doha'
            }
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/72 to-[#080808]/45"
            aria-hidden="true"
          />
          <div
            className={`absolute inset-0 ${
              isRtl
                ? 'bg-gradient-to-l from-[#080808]/92 via-[#080808]/55 to-transparent'
                : 'bg-gradient-to-r from-[#080808]/92 via-[#080808]/55 to-transparent'
            }`}
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-32 pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#D8D8D8]">
              <BrandLogo variant="inline" />
              <span className="text-white/30" aria-hidden="true">·</span>
              <span>{lang === 'ar' ? 'المنصورة، الدوحة، قطر' : 'Al Mansoura, Doha, Qatar'}</span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <span className="text-[#FFC400] font-semibold">
                {lang === 'ar' ? settings.openingHoursAr : settings.openingHoursEn}
              </span>
            </div>

            <h1
              className="font-display font-extrabold text-white leading-[0.98]"
              style={{
                fontSize:
                  lang === 'ar'
                    ? 'clamp(2.8rem, 7vw, 5.5rem)'
                    : 'clamp(3.2rem, 8vw, 6.25rem)',
              }}
            >
              {lang === 'ar' ? settings.heroHeadlineAr : settings.heroHeadlineEn}
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-[#D8D8D8] max-w-xl leading-relaxed">
              {lang === 'ar' ? settings.heroSubtitleAr : settings.heroSubtitleEn}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigate('memberships')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <span>{lang === 'ar' ? 'اشترك الآن' : 'JOIN NOW'}</span>
                <Arrow className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={scrollToExplore}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold border border-white/30 text-white hover:border-[#FFC400] hover:text-[#FFC400] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <span>{lang === 'ar' ? 'استكشف المرافق' : 'EXPLORE FACILITIES'}</span>
              </button>
            </div>
          </motion.div>

          <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#D8D8D8]">
              <span>
                {lang === 'ar'
                  ? 'NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر'
                  : 'NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar'}
              </span>
              <span className="text-white/25" aria-hidden="true">/</span>
              <a
                href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
                className="ltr-inline font-mono tabular-nums hover:text-[#FFC400]"
              >
                {settings.phone}
              </a>
              {!settings.hoursConfirmed && (
                <>
                  <span className="text-white/25" aria-hidden="true">/</span>
                  <span className="text-[#9A9A9A]">
                    {lang === 'ar' ? 'الدوام بانتظار تأكيد الإدارة' : 'Hours pending confirmation'}
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={scrollToExplore}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#FFC400] hover:text-white transition-colors self-start sm:self-auto"
            >
              <span>{lang === 'ar' ? 'تصفح المزيد' : 'Scroll to explore'}</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-4 h-4" />
              </motion.span>
            </button>
          </div>
        </div>
      </section>

      {/* ACTIVE PROMOTION STRIP (only if created & active in Admin) */}
      {activePromos.length > 0 && (
        <section className="bg-[#FFC400] text-[#080808] py-4 border-b border-black/15">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm font-bold">
              <span>{lang === 'ar' ? activePromos[0].badgeAr : activePromos[0].badgeEn}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'ar' ? activePromos[0].titleAr : activePromos[0].titleEn}</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('memberships')}
              className="text-xs font-bold underline underline-offset-4 hover:opacity-75"
            >
              {lang === 'ar' ? 'عرض التفاصيل' : 'View offer'}
            </button>
          </div>
        </section>
      )}

      {/* ABOUT FITNESS ONE */}
      <section className="py-20 lg:py-24 bg-[#0D0D0D] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs text-[#FFC400] font-semibold">
              {lang === 'ar' ? 'عن FITNESS ONE' : 'About FITNESS ONE'}
            </p>
            <h2
              className="font-display font-extrabold text-white leading-[1.05]"
              style={{ fontSize: lang === 'ar' ? 'clamp(2rem, 4vw, 3.2rem)' : 'clamp(2.2rem, 4.5vw, 3.6rem)' }}
            >
              {lang === 'ar'
                ? 'بيئة تدريب حقيقية مبنية على الاستمرارية والانضباط.'
                : 'A REAL TRAINING FLOOR BUILT FOR CONSISTENCY.'}
            </h2>
            <p className="text-base text-[#D8D8D8] leading-relaxed max-w-2xl">
              {lang === 'ar'
                ? 'في NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر، يجمع FITNESS ONE GYM بين أجهزة القوة، الأوزان الحرة، منطقة الكارديو، والتوجيه الفني لمساعدتك على تحقيق أهدافك بخطوات ثابتة.'
                : 'Located at NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar, FITNESS ONE GYM brings together strength machines, free weights, cardio equipment, and coaching guidance built around real effort.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFC400] hover:text-white transition-colors"
            >
              <span>{lang === 'ar' ? 'اقرأ المزيد عن النادي' : 'Read more about us'}</span>
              <Arrow className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-5">
            <MediaImage
              src={UPLOADED_MEDIA.wallArtwork}
              alt={lang === 'ar' ? 'جدارية FITNESS ONE الفنية' : 'FITNESS ONE wall artwork'}
              className="aspect-square w-full border border-white/10"
            />
          </div>
        </div>
      </section>

      {/* FACILITIES OVERVIEW */}
      <section
        id="home-facilities"
        className="py-20 lg:py-28 bg-[#080808] border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs text-[#FFC400] font-semibold">
                {lang === 'ar' ? 'مرافق النادي' : 'Branch Facilities'}
              </p>
              <h2
                className="font-display font-extrabold text-white leading-[1.05]"
                style={{ fontSize: lang === 'ar' ? 'clamp(2rem, 4vw, 3.2rem)' : 'clamp(2.2rem, 4.5vw, 3.75rem)' }}
              >
                {lang === 'ar' ? 'معدات حقيقية. مساحة مجهزة بالكامل.' : 'REAL EQUIPMENT. SERIOUS SPACE.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('facilities')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFC400] hover:text-white whitespace-nowrap self-start md:self-auto"
            >
              <span>{lang === 'ar' ? 'عرض جميع المرافق (9)' : 'View all 9 facilities'}</span>
              <Arrow className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {featuredFacilities.map((f, idx) => (
              <article
                key={f.id}
                className={`${
                  idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5'
                } bg-[#111111] border border-white/10 flex flex-col`}
              >
                {f.imageUrl && (
                  <MediaImage
                    src={f.imageUrl}
                    alt={lang === 'ar' ? f.nameAr : f.nameEn}
                    className="aspect-[16/10] w-full"
                  />
                )}
                <div className="p-6 space-y-2">
                  <span className="font-mono text-xs text-[#FFC400] tabular-nums ltr-inline">
                    {f.index}.
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {lang === 'ar' ? f.nameAr : f.nameEn}
                  </h3>
                  <p className="text-sm text-[#D8D8D8] leading-relaxed">
                    {lang === 'ar' ? f.descAr : f.descEn}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D8D8D8]">
            {DEFAULT_FACILITIES.slice(4).map((item) => (
              <span key={item.id}>{lang === 'ar' ? item.nameAr : item.nameEn}</span>
            ))}
            <span className="text-[#FFC400]">
              {lang === 'ar' ? 'مدربون متاحون 24 ساعة (حسب التأكيد)' : '24h Trainers Available (pending confirmation)'}
            </span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 lg:py-28 bg-[#0E0E0E] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs text-[#FFC400] font-semibold">
                {lang === 'ar' ? 'خدمات التدريب' : 'Training Services'}
              </p>
              <h2
                className="font-display font-extrabold text-white leading-[1.05]"
                style={{ fontSize: lang === 'ar' ? 'clamp(2rem, 4vw, 3.2rem)' : 'clamp(2.2rem, 4.5vw, 3.75rem)' }}
              >
                {lang === 'ar' ? 'مصممة لكل هدف رياضي.' : 'BUILT FOR EVERY GOAL.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFC400] hover:text-white whitespace-nowrap self-start md:self-auto"
            >
              <span>{lang === 'ar' ? 'عرض جميع الخدمات (9)' : 'Explore all 9 services'}</span>
              <Arrow className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-s border-white/10">
            {previewServices.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() =>
                  navigate(s.id === 'personal-training' ? 'personal-training' : 'services')
                }
                className="group p-7 text-start bg-[#111111] hover:bg-[#171717] border-e border-b border-white/10 transition-colors flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#FFC400] tabular-nums ltr-inline">
                    {s.index}.
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-[#FFC400] transition-colors">
                    {lang === 'ar' ? s.nameAr : s.nameEn}
                  </h3>
                  <p className="text-sm text-[#D8D8D8] leading-relaxed">
                    {lang === 'ar' ? s.shortAr : s.shortEn}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#9A9A9A] group-hover:text-white">
                  <span>{lang === 'ar' ? 'التفاصيل' : 'View details'}</span>
                  <Arrow className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMATION FEATURE (Coach FAYIS only) */}
      <section className="py-20 lg:py-28 bg-[#080808] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs text-[#FFC400] font-semibold">
              {lang === 'ar' ? 'قصة التحول' : 'Transformation Story'}
            </p>
            <h2
              className="font-display font-extrabold text-white leading-[1.05]"
              style={{ fontSize: lang === 'ar' ? 'clamp(2.2rem, 4.5vw, 3.5rem)' : 'clamp(2.4rem, 5vw, 4rem)' }}
            >
              {lang === 'ar' ? 'كوتش فايس' : 'COACH FAYIS'}
            </h2>
            <div className="grid grid-cols-2 max-w-md border border-white/10 bg-[#111111]">
              <div className="p-5 border-e border-white/10">
                <p className="text-xs text-[#9A9A9A]">{lang === 'ar' ? 'قبل' : 'BEFORE'}</p>
                <p className="font-display text-4xl font-extrabold text-white tabular-nums mt-1 ltr-inline">
                  72 KG
                </p>
              </div>
              <div className="p-5 bg-[#171717]">
                <p className="text-xs text-[#FFC400]">{lang === 'ar' ? 'بعد' : 'AFTER'}</p>
                <p className="font-display text-4xl font-extrabold text-[#FFC400] tabular-nums mt-1 ltr-inline">
                  59 KG
                </p>
              </div>
            </div>
            <p className="text-base text-[#D8D8D8] leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'نتائج موثقة كما وردت في المادة الرسمية المرفقة من FITNESS ONE بدون أي أرقام مختلقة أو قصص إضافية.'
                : 'Preserved verbatim from the supplied official FITNESS ONE transformation graphic — no fabricated results.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('transformations')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFC400] hover:text-white"
            >
              <span>{lang === 'ar' ? 'عرض قصة التحول' : 'View Transformation Story'}</span>
              <Arrow className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6">
            <MediaImage
              src={UPLOADED_MEDIA.fayisTransformation}
              alt={lang === 'ar' ? 'تحول كوتش فايس قبل 72 كجم وبعد 59 كجم' : 'Coach FAYIS transformation BEFORE 72 KG AFTER 59 KG'}
              preserveFull
              className="aspect-[4/5] w-full max-w-lg mx-auto border border-white/10"
            />
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-20 lg:py-28 bg-[#0D0D0D] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <p className="text-xs text-[#FFC400] font-semibold">
                {lang === 'ar' ? 'معرض الصور' : 'Photo Gallery'}
              </p>
              <h2 className="font-display text-4xl font-extrabold text-white">
                {lang === 'ar' ? 'من داخل فرع المنصورة' : 'INSIDE AL MANSOURA'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFC400] hover:text-white"
            >
              <span>{lang === 'ar' ? 'عرض المعرض الكامل' : 'Open full gallery'}</span>
              <Arrow className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {homeGallery.map((img) => (
              <MediaImage
                key={img.id}
                src={img.imageUrl}
                alt={lang === 'ar' ? img.titleAr : img.titleEn}
                preserveFull={!img.isBranchPhoto}
                onInspect={() => onInspect(img, gallery)}
                showInspectHint
                className="aspect-[4/3] w-full border border-white/10"
              />
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP CTA + CONTACT INFO */}
      <section className="py-20 lg:py-24 bg-[#FFC400] text-[#080808]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2
              className="font-display font-extrabold text-[#080808] leading-[1.05]"
              style={{ fontSize: lang === 'ar' ? 'clamp(2rem, 4.5vw, 3.4rem)' : 'clamp(2.4rem, 5vw, 4rem)' }}
            >
              {lang === 'ar' ? 'جاهز لبدء رحلتك التدريبية؟' : 'READY TO START TRAINING?'}
            </h2>
            <p className="text-base font-medium text-[#080808]/85">
              {lang === 'ar'
                ? 'أرسل استفسار عضوية الآن ليصلك الرد مباشرة من إدارة فرع المنصورة.'
                : 'Submit a membership inquiry and our Al Mansoura team will respond directly.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('memberships')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold bg-[#080808] text-white hover:bg-[#171717] transition-colors min-h-[48px]"
            >
              <span>{lang === 'ar' ? 'العضويات والاستفسار' : 'Memberships & Inquiry'}</span>
              <Arrow className="w-4 h-4" />
            </button>
            <a
              href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold border-2 border-[#080808] text-[#080808] hover:bg-[#080808] hover:text-white transition-colors min-h-[48px]"
            >
              <Phone className="w-4 h-4" />
              <span className="ltr-inline tabular-nums">{settings.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT & MAP PREVIEW */}
      <section className="py-20 lg:py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-xs text-[#FFC400] font-semibold">
                {lang === 'ar' ? 'الموقع ومعلومات التواصل' : 'Location & Contact'}
              </p>
              <h2 className="font-display text-4xl font-extrabold text-white">
                {lang === 'ar' ? 'المنصورة، الدوحة، قطر' : 'AL MANSOURA, DOHA'}
              </h2>
              <div className="space-y-4 pt-4 border-t border-white/10 text-sm text-[#D8D8D8]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FFC400] shrink-0 mt-0.5" />
                  <p>{lang === 'ar' ? settings.addressAr : settings.addressEn}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#FFC400] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">
                      {lang === 'ar' ? settings.openingHoursAr : settings.openingHoursEn}
                    </p>
                    {!settings.hoursConfirmed && (
                      <p className="text-xs text-[#9A9A9A] mt-0.5">
                        {lang === 'ar' ? settings.hoursNoteAr : settings.hoursNoteEn}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={settings.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133] min-h-[44px]"
              >
                <MapPin className="w-4 h-4" />
                <span>{lang === 'ar' ? 'خرائط جوجل' : 'Google Maps'}</span>
              </a>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-white/25 text-white hover:border-[#FFC400] hover:text-[#FFC400] min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-white/25 text-white hover:border-[#FFC400] hover:text-[#FFC400] min-h-[44px]"
              >
                <span>{lang === 'ar' ? 'صفحة التواصل' : 'Contact Page'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[320px] border border-white/10 bg-[#111111] overflow-hidden">
            <iframe
              title={lang === 'ar' ? 'خريطة موقع FITNESS ONE GYM' : 'FITNESS ONE GYM Map'}
              src={`${GOOGLE_MAPS_EMBED_URL}&hl=${lang}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[320px] grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
