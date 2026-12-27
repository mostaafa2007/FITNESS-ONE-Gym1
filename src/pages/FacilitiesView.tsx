import {
  Activity,
  Car,
  Clock,
  Droplets,
  Dumbbell,
  Layers,
  Lock,
  Shield,
  Shirt,
  Wifi,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { useApp } from '../context/AppContext';
import { DEFAULT_FACILITIES, UPLOADED_MEDIA } from '../data/defaults';

const ICONS = {
  shield: Shield,
  dumbbell: Dumbbell,
  activity: Activity,
  layers: Layers,
  car: Car,
  wifi: Wifi,
  lock: Lock,
  shirt: Shirt,
  droplets: Droplets,
};

export function FacilitiesView() {
  const { lang, settings, navigate } = useApp();
  const zones = DEFAULT_FACILITIES.filter((f) => f.isTrainingZone);
  const amenities = DEFAULT_FACILITIES.filter((f) => !f.isTrainingZone);

  return (
    <div className="bg-[#080808]">
      <PageHeader
        pageLabelAr="المرافق"
        pageLabelEn="Facilities"
        headlineAr="مرافق"
        headlineEn="OUR"
        highlightAr="النادي."
        highlightEn="FACILITIES."
        subtitleAr="عرض تفصيلي للمرافق المدعومة فعلياً في المواد الترويجية الرسمية لـ FITNESS ONE GYM بمنطقة المنصورة، الدوحة."
        subtitleEn="Dedicated sections strictly for the training zones and amenities supported by official FITNESS ONE GYM materials."
      />

      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          {zones.map((zone, idx) => (
            <article
              key={zone.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-white/10 last:pb-0 last:border-b-0"
            >
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                {zone.imageUrl && (
                  <MediaImage
                    src={zone.imageUrl}
                    alt={lang === 'ar' ? zone.nameAr : zone.nameEn}
                    className="aspect-[16/10] w-full border border-white/10"
                  />
                )}
              </div>
              <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="font-mono text-xs text-[#FFC400] ltr-inline">{zone.index}.</span>
                <h2 className="font-display text-4xl font-extrabold text-white">
                  {lang === 'ar' ? zone.nameAr : zone.nameEn}
                </h2>
                <p className="text-base text-[#D8D8D8] leading-relaxed">
                  {lang === 'ar' ? zone.descAr : zone.descEn}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#0D0D0D] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            {lang === 'ar' ? 'الخدمات والمرافق المساندة' : 'MEMBER AMENITIES'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {amenities.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <article
                  key={item.id}
                  className="p-7 bg-[#111111] border border-white/10 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#FFC400] ltr-inline">{item.index}.</span>
                    <Icon className="w-5 h-5 text-[#FFC400]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {lang === 'ar' ? item.nameAr : item.nameEn}
                  </h3>
                  <p className="text-sm text-[#D8D8D8] leading-relaxed">
                    {lang === 'ar' ? item.descAr : item.descEn}
                  </p>
                </article>
              );
            })}

            <article className="p-7 bg-[#171717] border border-[#FFC400]/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#FFC400] ltr-inline">10.</span>
                <Clock className="w-5 h-5 text-[#FFC400]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FFC400]">
                {lang === 'ar' ? settings.openingHoursAr : settings.openingHoursEn}
              </h3>
              <p className="text-sm text-[#D8D8D8] leading-relaxed">
                {settings.hoursConfirmed
                  ? lang === 'ar'
                    ? 'ساعات عمل مؤكدة لفرع المنصورة.'
                    : 'Confirmed operating hours for Al Mansoura branch.'
                  : lang === 'ar'
                    ? settings.hoursNoteAr
                    : settings.hoursNoteEn}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <MediaImage
              src={UPLOADED_MEDIA.facilitiesPromo}
              alt={lang === 'ar' ? 'دليل المرافق والخدمات الرسمي' : 'Official facilities & services promo'}
              preserveFull
              className="aspect-square w-full border border-white/10"
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              {lang === 'ar' ? 'المرجع الرسمي للفرع' : 'OFFICIAL BRANCH REFERENCE'}
            </h2>
            <p className="text-base text-[#D8D8D8] leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'تم توثيق جميع المرافق بناءً على الملصق الرسمي المرفق: المواقف، واي فاي مجاني، الخزائن، غرفة التبديل، الاستحمام، وتوفر مدربين على مدار 24 ساعة.'
                : 'Every amenity listed matches our supplied official promotional graphic: Parking, Free Wi-Fi, Lockers, Changing Room, Shower, and 24h Trainers Available.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-6 py-3 text-sm font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133]"
            >
              {lang === 'ar' ? 'تأكد من الساعات وتواصل معنا' : 'Confirm Hours & Visit'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
