import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Instagram,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import { GOOGLE_MAPS_EMBED_URL, buildWhatsAppHref } from '../data/defaults';
import { submitContactMessage } from '../lib/firestoreService';

export function ContactView() {
  const { lang, settings } = useApp();
  const waHref = settings.whatsappEnabled
    ? buildWhatsAppHref(settings.whatsappNumber, lang)
    : null;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [refCode, setRefCode] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = lang === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your name.';
    }
    if (!/^[+\d\s()-]{7,24}$/.test(phone.trim())) {
      next.phone = lang === 'ar' ? 'يرجى إدخال رقم هاتف صحيح.' : 'Enter a valid phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = lang === 'ar' ? 'البريد الإلكتروني غير صحيح.' : 'Enter a valid email address.';
    }
    if (message.trim().length < 5) {
      next.message =
        lang === 'ar'
          ? 'يرجى كتابة رسالة واضحة (5 أحرف على الأقل).'
          : 'Please write a short message (at least 5 characters).';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const res = await submitContactMessage({
        fullName,
        phone,
        email,
        topic,
        preferredLang: lang,
        message,
      });
      setRefCode(res.refCode);
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setSubmitError(
        lang === 'ar'
          ? 'تعذر إرسال الرسالة الآن. يرجى المحاولة مجدداً أو الاتصال بنا مباشرة.'
          : 'Could not send message right now. Please try again or call us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#080808]">
      <PageHeader
        pageLabelAr="تواصل معنا"
        pageLabelEn="Contact"
        headlineAr="زيارة فرع"
        headlineEn="VISIT"
        highlightAr="المنصورة."
        highlightEn="AL MANSOURA."
        subtitleAr="FITNESS ONE GYM — NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر."
        subtitleEn="FITNESS ONE GYM — NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar."
      />

      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="pb-6 border-b border-white/10 flex items-start gap-4">
              <MapPin className="w-5 h-5 text-[#FFC400] mt-1 shrink-0" />
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-white">
                  {lang === 'ar' ? 'العنوان' : 'Address'}
                </h2>
                <p className="text-sm text-[#D8D8D8] leading-relaxed">
                  {lang === 'ar' ? settings.addressAr : settings.addressEn}
                </p>
              </div>
            </div>

            <div className="pb-6 border-b border-white/10 flex items-start gap-4">
              <Phone className="w-5 h-5 text-[#FFC400] mt-1 shrink-0" />
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-white">
                  {lang === 'ar' ? 'الهاتف' : 'Phone'}
                </h2>
                <a
                  href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
                  className="ltr-inline font-mono text-base text-white hover:text-[#FFC400] tabular-nums"
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="pb-6 border-b border-white/10 flex items-start gap-4">
              <Clock className="w-5 h-5 text-[#FFC400] mt-1 shrink-0" />
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-white">
                  {lang === 'ar' ? 'ساعات العمل' : 'Opening Hours'}
                </h2>
                <p className="font-semibold text-[#FFC400]">
                  {lang === 'ar' ? settings.openingHoursAr : settings.openingHoursEn}
                </p>
                {!settings.hoursConfirmed && (
                  <p className="text-xs text-[#9A9A9A]">
                    {lang === 'ar' ? settings.hoursNoteAr : settings.hoursNoteEn}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Instagram className="w-5 h-5 text-[#FFC400] mt-1 shrink-0" />
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-white">Instagram</h2>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#D8D8D8] hover:text-[#FFC400] ltr-inline"
                >
                  <span>@fitnessone_qa</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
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
            </div>
          </div>

          {/* Contact Form (persists to Firestore contact_messages) */}
          <div className="lg:col-span-7 bg-[#111111] border border-white/10 p-6 sm:p-10">
            <h2 className="font-display text-3xl font-extrabold text-white mb-2">
              {lang === 'ar' ? 'أرسل رسالة للإدارة' : 'SEND A MESSAGE'}
            </h2>
            <p className="text-sm text-[#9A9A9A] mb-7">
              {lang === 'ar'
                ? 'تُحفظ رسالتك بأمان داخل قاعدة البيانات وتظهر فقط للإدارة المعتمدة.'
                : 'Messages are stored securely and visible strictly to authorized club admins.'}
            </p>

            {refCode ? (
              <div className="p-6 bg-[#171717] border border-[#FFC400] space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FFC400] shrink-0" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {lang === 'ar' ? 'تم إرسال رسالتك بنجاح' : 'Message Received'}
                    </h3>
                    <p className="text-sm text-[#D8D8D8] mt-1">
                      {lang === 'ar' ? 'الرقم المرجعي:' : 'Reference:'}{' '}
                      <span className="font-mono font-bold text-[#FFC400] ltr-inline">
                        {refCode}
                      </span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRefCode(null)}
                  className="px-5 py-2.5 text-sm font-semibold border border-white/20 text-white hover:border-[#FFC400]"
                >
                  {lang === 'ar' ? 'إرسال رسالة أخرى' : 'Send Another'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {submitError && (
                  <div className="p-4 bg-red-950/50 border border-red-500/60 text-sm text-red-200">
                    {submitError}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#D8D8D8]">
                      {lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full px-4 py-3 text-sm bg-[#080808] border text-white focus:outline-none focus:border-[#FFC400] ${
                        errors.fullName ? 'border-red-500' : 'border-white/15'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-400">{errors.fullName}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#D8D8D8]">
                      {lang === 'ar' ? 'رقم الهاتف *' : 'Phone *'}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full px-4 py-3 text-sm bg-[#080808] border text-white font-mono focus:outline-none focus:border-[#FFC400] ${
                        errors.phone ? 'border-red-500' : 'border-white/15'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#D8D8D8]">
                      {lang === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email (Optional)'}
                    </label>
                    <input
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#080808] border border-white/15 text-white focus:outline-none focus:border-[#FFC400]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#D8D8D8]">
                      {lang === 'ar' ? 'الموضوع' : 'Topic'}
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#080808] border border-white/15 text-white focus:outline-none focus:border-[#FFC400]"
                    >
                      <option value="General Inquiry">
                        {lang === 'ar' ? 'استفسار عام' : 'General Inquiry'}
                      </option>
                      <option value="Membership">
                        {lang === 'ar' ? 'الاشتراكات' : 'Membership'}
                      </option>
                      <option value="Personal Training">
                        {lang === 'ar' ? 'التدريب الشخصي' : 'Personal Training'}
                      </option>
                      <option value="Opening Hours">
                        {lang === 'ar' ? 'ساعات العمل' : 'Opening Hours'}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#D8D8D8]">
                    {lang === 'ar' ? 'الرسالة *' : 'Message *'}
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`w-full px-4 py-3 text-sm bg-[#080808] border text-white focus:outline-none focus:border-[#FFC400] ${
                      errors.message ? 'border-red-500' : 'border-white/15'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133] disabled:opacity-60 min-h-[48px]"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {lang === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="w-full h-[380px] sm:h-[440px] border border-white/10 bg-[#111111] overflow-hidden">
            <iframe
              title={lang === 'ar' ? 'خريطة موقع FITNESS ONE GYM' : 'FITNESS ONE GYM Map'}
              src={`${GOOGLE_MAPS_EMBED_URL}&hl=${lang}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale contrast-125 opacity-95 hover:grayscale-0 transition-all"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#9A9A9A]">
              {lang === 'ar' ? settings.addressAr : settings.addressEn}
            </p>
            <a
              href={settings.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133]"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'افتح الاتجاهات في خرائط جوجل' : 'Open Directions in Google Maps'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
