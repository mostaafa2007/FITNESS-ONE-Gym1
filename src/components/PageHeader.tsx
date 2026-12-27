import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface PageHeaderProps {
  pageLabelAr: string;
  pageLabelEn: string;
  headlineAr: string;
  headlineEn: string;
  highlightAr?: string;
  highlightEn?: string;
  subtitleAr: string;
  subtitleEn: string;
}

export function PageHeader({
  pageLabelAr,
  pageLabelEn,
  headlineAr,
  headlineEn,
  highlightAr,
  highlightEn,
  subtitleAr,
  subtitleEn,
}: PageHeaderProps) {
  const { lang, isRtl, navigate } = useApp();
  const Chevron = isRtl ? ChevronLeft : ChevronRight;

  return (
    <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 border-b border-white/10 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-2 text-xs text-[#9A9A9A] mb-6">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="hover:text-[#FFC400] transition-colors"
          >
            {lang === 'ar' ? 'الرئيسية' : 'Home'}
          </button>
          <Chevron className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-[#FFC400]">{lang === 'ar' ? pageLabelAr : pageLabelEn}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl space-y-5"
        >
          <h1
            className="font-display font-extrabold text-white leading-[1.05]"
            style={{
              fontSize:
                lang === 'ar'
                  ? 'clamp(2.2rem, 5vw, 4rem)'
                  : 'clamp(2.6rem, 6vw, 4.75rem)',
              textWrap: 'balance',
            }}
          >
            {lang === 'ar' ? headlineAr : headlineEn}{' '}
            {(lang === 'ar' ? highlightAr : highlightEn) && (
              <span className="text-[#FFC400]">
                {lang === 'ar' ? highlightAr : highlightEn}
              </span>
            )}
          </h1>
          <p className="text-base sm:text-lg text-[#D8D8D8] leading-relaxed max-w-2xl">
            {lang === 'ar' ? subtitleAr : subtitleEn}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
