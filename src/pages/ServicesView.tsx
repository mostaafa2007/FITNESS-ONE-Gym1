import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { useApp } from '../context/AppContext';
import { UPLOADED_MEDIA, buildWhatsAppHref } from '../data/defaults';

export function ServicesView() {
  const { lang, isRtl, services, settings, navigate } = useApp();
  const [selectedId, setSelectedId] = useState<string>('all');
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const activeServices = services.filter((s) => s.isActive);
  const shown =
    selectedId === 'all' ? activeServices : activeServices.filter((s) => s.id === selectedId);

  return (
    <div className="bg-[#080808]">
      <PageHeader
        pageLabelAr="الخدمات التدريبية"
        pageLabelEn="Training Services"
        headlineAr="خدمات"
        headlineEn="TRAINING"
        highlightAr="التدريب."
        highlightEn="SERVICES."
        subtitleAr="تسع خدمات تدريبية متكاملة تشمل الكارديو والقوة والمقاومة والتدريب الشخصي والتغذية والتحكم بالوزن والتدريب الجماعي ورفع الأثقال."
        subtitleEn="Nine core training disciplines spanning cardio, strength, resistance, personal coaching, nutrition, weight control, group energy, and weight training."
      />

      {/* Interactive Filter Tabs */}
      <div className="border-b border-white/10 bg-[#0D0D0D] sticky top-16 sm:top-[72px] z-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedId === 'all'
                  ? 'bg-[#FFC400] text-[#080808]'
                  : 'bg-[#171717] text-[#D8D8D8] hover:text-white'
              }`}
            >
              {lang === 'ar' ? `الكل (${activeServices.length})` : `All (${activeServices.length})`}
            </button>
            {activeServices.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedId(s.id)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedId === s.id
                    ? 'bg-[#FFC400] text-[#080808]'
                    : 'bg-[#171717] text-[#D8D8D8] hover:text-white'
                }`}
              >
                {lang === 'ar' ? s.nameAr : s.nameEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          {shown.map((s, idx) => {
            const preserveFull =
              s.imageUrl === UPLOADED_MEDIA.personalTraining ||
              s.imageUrl === UPLOADED_MEDIA.fayisTransformation ||
              s.imageUrl === UPLOADED_MEDIA.trainingPromo ||
              s.imageUrl === UPLOADED_MEDIA.facilitiesPromo ||
              s.imageUrl === UPLOADED_MEDIA.memberCommunity;

            const waHref = settings.whatsappEnabled
              ? buildWhatsAppHref(
                  settings.whatsappNumber,
                  lang,
                  lang === 'ar'
                    ? `مرحباً FITNESS ONE، أريد معرفة المزيد عن خدمة ${s.nameAr}.`
                    : `Hello FITNESS ONE, I would like to know more about ${s.nameEn}.`
                )
              : null;

            return (
              <article
                key={s.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-white/10 last:pb-0 last:border-b-0"
              >
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <MediaImage
                    src={s.imageUrl}
                    alt={lang === 'ar' ? s.nameAr : s.nameEn}
                    preserveFull={preserveFull}
                    className={`${preserveFull ? 'aspect-[4/5]' : 'aspect-[4/3]'} w-full border border-white/10`}
                  />
                </div>
                <div className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <span className="font-mono text-xs text-[#FFC400] ltr-inline">{s.index}.</span>
                  <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
                    {lang === 'ar' ? s.nameAr : s.nameEn}
                  </h2>
                  <p className="text-base text-[#D8D8D8] leading-relaxed max-w-2xl">
                    {lang === 'ar' ? s.descriptionAr : s.descriptionEn}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('memberships')}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133] min-h-[44px]"
                    >
                      <span>{lang === 'ar' ? 'استفسر عن الخدمة' : 'Inquire Now'}</span>
                      <Arrow className="w-4 h-4" />
                    </button>
                    {waHref && (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-white/25 text-white hover:border-[#FFC400] hover:text-[#FFC400] min-h-[44px]"
                      >
                        {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
                      </a>
                    )}
                    {s.id === 'personal-training' && (
                      <button
                        type="button"
                        onClick={() => navigate('personal-training')}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-white/25 text-white hover:border-[#FFC400] hover:text-[#FFC400] min-h-[44px]"
                      >
                        {lang === 'ar' ? 'صفحة التدريب الشخصي' : 'Personal Training Page'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <MediaImage
              src={UPLOADED_MEDIA.trainingPromo}
              alt={lang === 'ar' ? 'ملصق التخصصات التدريبية' : 'Training disciplines promo'}
              preserveFull
              className="aspect-square w-full border border-white/10"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              {lang === 'ar' ? 'احصل على الجسم الذي تطمح إليه' : 'GET THE BODY YOU WANT'}
            </h2>
            <p className="text-base text-[#D8D8D8] leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'تم تجميع جميع التخصصات من المواد الترويجية الرسمية لـ FITNESS ONE GYM. يمكن للإدارة تعديل أو تفعيل الخدمات مباشرة من لوحة الإدارة.'
                : 'Compiled directly from supplied FITNESS ONE promotional graphics. Admins can edit, enable, or disable services anytime from the Admin Dashboard.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
