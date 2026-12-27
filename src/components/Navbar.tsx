import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, MapPin, Menu, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useApp } from '../context/AppContext';
import { HEADER_NAV_IDS, PUBLIC_ROUTES } from '../i18n/types';
import { buildWhatsAppHref } from '../data/defaults';

export function Navbar() {
  const { lang, isRtl, setLang, route, navigate, settings } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const waHref = settings.whatsappEnabled
    ? buildWhatsAppHref(settings.whatsappNumber, lang)
    : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const handleLink = (id: typeof route) => {
    setDrawerOpen(false);
    navigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 border-b ${
          scrolled || route !== 'home'
            ? 'bg-[#080808]/95 backdrop-blur-md border-white/10'
            : 'bg-gradient-to-b from-[#080808]/92 via-[#080808]/50 to-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-16 sm:h-[72px] px-4 sm:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => handleLink('home')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] whitespace-nowrap shrink-0"
            aria-label="FITNESS ONE GYM"
          >
            <BrandLogo variant="inline" />
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          >
            {HEADER_NAV_IDS.map((id) => {
              const def = PUBLIC_ROUTES.find((r) => r.id === id)!;
              const isActive = route === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleLink(id)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] ${
                    isActive ? 'text-[#FFC400]' : 'text-[#D8D8D8] hover:text-white'
                  }`}
                >
                  {lang === 'ar' ? def.labelAr : def.labelEn}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#FFC400] transition-transform duration-200 ${
                      isRtl ? 'origin-right' : 'origin-left'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              className="inline-flex items-center text-xs font-semibold border border-white/15 bg-[#121212] shrink-0"
              role="group"
              aria-label={lang === 'ar' ? 'اختيار اللغة' : 'Language switcher'}
            >
              <button
                type="button"
                onClick={() => setLang('ar')}
                className={`px-2.5 py-2 transition-colors whitespace-nowrap ${
                  lang === 'ar'
                    ? 'bg-[#FFC400] text-[#080808]'
                    : 'text-[#D8D8D8] hover:text-white'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-2 transition-colors whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#FFC400] text-[#080808]'
                    : 'text-[#D8D8D8] hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleLink('memberships')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold bg-[#FFC400] text-[#080808] hover:bg-[#ffd133] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {lang === 'ar' ? 'اشترك الآن' : 'Join Now'}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-white/20 text-white hover:border-[#FFC400] hover:text-[#FFC400] transition-colors shrink-0"
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Open menu'}
              aria-expanded={drawerOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#080808]/80 backdrop-blur-sm lg:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              key="drawer-panel"
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`h-full w-full max-w-sm bg-[#0E0E0E] border-white/10 flex flex-col justify-between overflow-y-auto ${
                isRtl ? 'mr-auto border-e' : 'ml-auto border-s'
              }`}
              aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile menu'}
            >
              <div>
                <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
                  <BrandLogo variant="inline" />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex items-center justify-center w-10 h-10 border border-white/15 text-white hover:border-[#FFC400] hover:text-[#FFC400]"
                    aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="px-5 py-5 flex flex-col">
                  {PUBLIC_ROUTES.map((def, idx) => {
                    const isActive = route === def.id;
                    return (
                      <button
                        key={def.id}
                        type="button"
                        onClick={() => handleLink(def.id)}
                        className={`flex items-baseline gap-4 py-3 text-start border-b border-white/10 transition-colors ${
                          isActive ? 'text-[#FFC400]' : 'text-white hover:text-[#FFC400]'
                        }`}
                      >
                        <span className="font-mono text-xs tabular-nums text-[#9A9A9A]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-xl font-bold">
                          {lang === 'ar' ? def.labelAr : def.labelEn}
                        </span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => handleLink('admin')}
                    className="flex items-center gap-3 py-3.5 text-start text-sm text-[#FFC400] hover:text-white"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard'}</span>
                  </button>
                </nav>
              </div>

              <div className="px-5 py-6 border-t border-white/10 bg-[#080808] space-y-3">
                <p className="text-xs text-[#9A9A9A] leading-relaxed">
                  {lang === 'ar' ? settings.addressAr : settings.addressEn}
                </p>
                <div className={`grid gap-2.5 ${waHref ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3 text-xs font-bold bg-[#FFC400] text-[#080808]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                    </a>
                  )}
                  <a
                    href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 py-3 text-xs font-semibold border border-white/20 text-white ltr-inline tabular-nums"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{settings.phone}</span>
                  </a>
                </div>
                <div className="flex items-center justify-between pt-2 text-xs text-[#D8D8D8]">
                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#FFC400]"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'خرائط جوجل' : 'Google Maps'}</span>
                  </a>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#FFC400] ltr-inline"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>@fitnessone_qa</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
