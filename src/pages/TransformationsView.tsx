import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { useApp } from '../context/AppContext';
import { UPLOADED_MEDIA } from '../data/defaults';

export function TransformationsView() {
  const { lang, isRtl, settings, navigate } = useApp();
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-[#080808]">
      <PageHeader
        pageLabelAr="قصص التحول"
        pageLabelEn="Transformations"
        headlineAr="تحول"
        headlineEn="REAL"
        highlightAr="حقيقي."
        highlightEn="TRANSFORMATION."
        subtitleAr="نستعرض قصة التحول الرسمية المرفقة لكوتش فايس مع الحفاظ الدقيق على البيانات المعلنة — دون اختلاق أي نتائج أو قصص إضافية."
        subtitleEn="Presenting the supplied official transformation showcase for Coach FAYIS with exact displayed weights — no fabricated testimonials."
      />

      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="bg-[#111111] border border-white/10 p-3 sm:p-4">
              <MediaImage
                src={UPLOADED_MEDIA.fayisTransformation}
                alt={
                  lang === 'ar'
                    ? 'قصة تحول كوتش فايس: قبل 72 كجم وبعد 59 كجم'
                    : 'Coach FAYIS transformation: BEFORE 72 KG, AFTER 59 KG'
                }
                preserveFull
                className="aspect-[4/5] w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <p className="text-xs text-[#FFC400] font-semibold">
                {lang === 'ar' ? 'تغيّر معنا' : 'Transform With Us'}
              </p>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-white">
                {lang === 'ar' ? 'كوتش فايس' : 'COACH FAYIS'}
              </h2>
            </div>

            <div className="grid grid-cols-2 border border-white/15 bg-[#111111]">
              <div className="p-6 sm:p-8 border-e border-white/15">
                <p className="text-xs text-[#9A9A9A] font-semibold">
                  {lang === 'ar' ? 'قبل' : 'BEFORE'}
                </p>
                <p className="font-display text-5xl sm:text-6xl font-extrabold text-white tabular-nums mt-2 ltr-inline">
                  72 KG
                </p>
              </div>
              <div className="p-6 sm:p-8 bg-[#171717]">
                <p className="text-xs text-[#FFC400] font-semibold">
                  {lang === 'ar' ? 'بعد' : 'AFTER'}
                </p>
                <p className="font-display text-5xl sm:text-6xl font-extrabold text-[#FFC400] tabular-nums mt-2 ltr-inline">
                  59 KG
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between py-4 border-y border-white/10 text-sm">
              <span className="text-[#9A9A9A]">
                {lang === 'ar' ? 'الفرق الموضح في الوزن' : 'Displayed weight difference'}
              </span>
              <span className="font-mono font-semibold text-white ltr-inline tabular-nums">
                13 KG (72 KG → 59 KG)
              </span>
            </div>

            <p className="text-base text-[#D8D8D8] leading-relaxed">
              {lang === 'ar'
                ? 'تم الاحتفاظ باسم المدرب والأوزان المعروضة (72 كجم قبل / 59 كجم بعد) كما وردت في التصميم الرسمي تماماً.'
                : 'Preserved verbatim from the original supplied promotional graphic: Coach FAYIS — BEFORE: 72 KG, AFTER: 59 KG.'}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('memberships')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133] min-h-[44px]"
              >
                <span>{lang === 'ar' ? 'ابدأ رحلتك الآن' : 'Start Your Journey'}</span>
                <Arrow className="w-4 h-4" />
              </button>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-white/25 text-white hover:border-[#FFC400] hover:text-[#FFC400] min-h-[44px] ltr-inline"
              >
                @fitnessone_qa
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
