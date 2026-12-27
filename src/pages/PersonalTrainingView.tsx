import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { useApp } from '../context/AppContext';
import { UPLOADED_MEDIA } from '../data/defaults';

export function PersonalTrainingView() {
  const { lang, isRtl, trainers, settings, navigate } = useApp();
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const visibleTrainers = trainers.filter((t) => t.isVisible);

  const features = lang === 'ar'
    ? [
        'جلسات تدريب بإشراف مباشر لضبط الوضعية والحركة',
        'التركيز على إتقان التكنيك الصحيح قبل زيادة الأوزان',
        'توجيه منظم للتمارين الحرة والأجهزة والكارديو',
        'مواءمة التمارين مع أهداف القوة أو اللياقة أو التحكم بالوزن',
      ]
    : [
        'Trainer-assisted floor sessions guiding posture and tempo',
        'Technique-first coaching before increasing working weights',
        'Structured guidance across free weights, machines, and cardio',
        'Aligned with strength, conditioning, or weight control goals',
      ];

  return (
    <div className="bg-[#080808]">
      <PageHeader
        pageLabelAr="التدريب الشخصي"
        pageLabelEn="Personal Training"
        headlineAr="التكنيك"
        headlineEn="FORM BEFORE"
        highlightAr="قبل الوزن."
        highlightEn="WEIGHT."
        subtitleAr="إشراف تدريبي يركز على إتقان الحركة الصحيحة والتدرج الآمن نحو أهدافك في FITNESS ONE GYM الدوحة."
        subtitleEn="Hands-on coaching centered on mastering exercise technique and steady progression at FITNESS ONE GYM Doha."
      />

      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <MediaImage
              src={UPLOADED_MEDIA.personalTraining}
              alt={
                lang === 'ar'
                  ? 'مدرب شخصي يوجه متدرباً على تمرين الكيبل في FITNESS ONE'
                  : 'Personal trainer guiding a member on a cable exercise at FITNESS ONE'
              }
              preserveFull
              className="aspect-[4/5] w-full max-w-lg mx-auto border border-white/10"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              {lang === 'ar' ? 'أتقن الأداء أولاً' : 'MASTER TECHNIQUE FIRST'}
            </h2>
            <p className="text-base text-[#D8D8D8] leading-relaxed">
              {lang === 'ar'
                ? 'نؤمن في FITNESS ONE GYM بأن التقدم الحقيقي يبدأ بالتحكم في التمرين والانضباط الفني قبل إضافة أي أوزان إضافية. تواصل معنا للاستفسار عن مواعيد المدربين المتاحة.'
                : 'At FITNESS ONE GYM, progress starts with control and technique before adding load. Contact our Al Mansoura front desk to inquire about trainer availability.'}
            </p>

            <ul className="space-y-3 pt-2 border-t border-white/10">
              {features.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#D8D8D8]">
                  <CheckCircle2 className="w-4 h-4 text-[#FFC400] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-3">
              <button
                type="button"
                onClick={() => navigate('memberships')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133] min-h-[44px]"
              >
                <span>{lang === 'ar' ? 'اطلب استشارة تدريب شخصي' : 'Request PT Inquiry'}</span>
                <Arrow className="w-4 h-4" />
              </button>
              <a
                href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-white/25 text-white hover:border-[#FFC400] hover:text-[#FFC400] min-h-[44px]"
              >
                <Phone className="w-4 h-4" />
                <span className="ltr-inline tabular-nums">{settings.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Admin-managed Trainer Profiles (no invented credentials!) */}
      {visibleTrainers.length > 0 && (
        <section className="py-16 lg:py-24 bg-[#0D0D0D]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                {lang === 'ar' ? 'المدربون المعتمدون في الدليل' : 'FEATURED COACHES'}
              </h2>
              <p className="text-sm text-[#9A9A9A]">
                {lang === 'ar'
                  ? 'لا نضيف شهادات أو مؤهلات غير موثقة — تُدار الملفات حصرياً من لوحة الإدارة.'
                  : 'No invented credentials or certifications — profiles are managed exclusively by admins.'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleTrainers.map((t) => (
                <article
                  key={t.id}
                  className="bg-[#111111] border border-white/10 overflow-hidden flex flex-col"
                >
                  <MediaImage
                    src={t.imageUrl}
                    alt={lang === 'ar' ? t.nameAr : t.nameEn}
                    preserveFull
                    className="aspect-[4/5] w-full"
                  />
                  <div className="p-6 space-y-2">
                    <h3 className="font-display text-2xl font-bold text-white">
                      {lang === 'ar' ? t.nameAr : t.nameEn}
                    </h3>
                    <p className="text-xs text-[#FFC400]">
                      {lang === 'ar' ? t.roleAr : t.roleEn}
                    </p>
                    <p className="text-sm text-[#D8D8D8] leading-relaxed">
                      {lang === 'ar' ? t.bioAr : t.bioEn}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
