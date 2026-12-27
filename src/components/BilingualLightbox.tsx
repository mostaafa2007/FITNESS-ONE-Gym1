import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GALLERY_CATEGORIES, type GalleryImageDoc } from '../data/defaults';

interface BilingualLightboxProps {
  items: GalleryImageDoc[];
  activeId: string | null;
  onClose: () => void;
  onSelect: (id: string) => void;
}

export function BilingualLightbox({
  items,
  activeId,
  onClose,
  onSelect,
}: BilingualLightboxProps) {
  const { lang, isRtl } = useApp();
  const activeIndex = activeId ? items.findIndex((i) => i.id === activeId) : -1;
  const active = activeIndex >= 0 ? items[activeIndex] : null;

  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && items.length > 1) {
        const delta = isRtl ? -1 : 1;
        onSelect(items[(activeIndex + delta + items.length) % items.length].id);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        const delta = isRtl ? 1 : -1;
        onSelect(items[(activeIndex + delta + items.length) % items.length].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [active, activeIndex, items, isRtl, onClose, onSelect]);

  const catLabel = active
    ? GALLERY_CATEGORIES.find((c) => c.key === active.category)
    : null;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#080808]/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? active.titleAr : active.titleEn}
          onClick={onClose}
        >
          <div
            className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs text-[#D8D8D8] min-w-0">
              <span className="font-mono tabular-nums text-[#FFC400] ltr-inline">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <span className="truncate">
                {catLabel ? (lang === 'ar' ? catLabel.labelAr : catLabel.labelEn) : active.category}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center w-10 h-10 border border-white/15 text-white hover:bg-[#FFC400] hover:text-[#080808] hover:border-[#FFC400] transition-colors"
              aria-label={lang === 'ar' ? 'إغلاق المعاينة' : 'Close preview'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center px-4 sm:px-14 py-6 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onSelect(items[(activeIndex - 1 + items.length) % items.length].id)
                }
                className={`absolute ${
                  isRtl ? 'right-3 sm:right-5' : 'left-3 sm:left-5'
                } z-10 inline-flex items-center justify-center w-11 h-11 bg-[#171717]/90 border border-white/15 text-white hover:bg-[#FFC400] hover:text-[#080808] transition-colors`}
                aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
              >
                {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
            )}

            <motion.img
              key={active.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              src={active.imageUrl}
              alt={lang === 'ar' ? active.titleAr : active.titleEn}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain border border-white/10"
            />

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onSelect(items[(activeIndex + 1) % items.length].id)}
                className={`absolute ${
                  isRtl ? 'left-3 sm:left-5' : 'right-3 sm:right-5'
                } z-10 inline-flex items-center justify-center w-11 h-11 bg-[#171717]/90 border border-white/15 text-white hover:bg-[#FFC400] hover:text-[#080808] transition-colors`}
                aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
              >
                {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
            )}
          </div>

          <div
            className="px-5 py-4 border-t border-white/10 bg-[#0d0d0d]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {lang === 'ar' ? active.titleAr : active.titleEn}
                </h3>
                <p className="text-sm text-[#D8D8D8] mt-0.5">
                  {lang === 'ar' ? active.captionAr : active.captionEn}
                </p>
              </div>
              <span className="text-xs text-[#9A9A9A] whitespace-nowrap shrink-0">
                {active.isBranchPhoto
                  ? lang === 'ar'
                    ? 'صورة حقيقية للفرع'
                    : 'Actual branch photograph'
                  : lang === 'ar'
                    ? 'مادة رسمية مرفقة'
                    : 'Official brand material'}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
