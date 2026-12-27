import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageHeader } from '../components/PageHeader';
import { MediaImage } from '../components/MediaImage';
import { useApp } from '../context/AppContext';
import { GALLERY_CATEGORIES, type GalleryCategoryKey, type GalleryImageDoc } from '../data/defaults';

interface GalleryViewProps {
  onInspect: (item: GalleryImageDoc, list: GalleryImageDoc[]) => void;
}

export function GalleryView({ onInspect }: GalleryViewProps) {
  const { lang, gallery } = useApp();
  const [selected, setSelected] = useState<'All' | GalleryCategoryKey>('All');

  const filtered = useMemo(() => {
    if (selected === 'All') return gallery;
    return gallery.filter((g) => g.category === selected);
  }, [gallery, selected]);

  return (
    <div className="bg-[#080808]">
      <PageHeader
        pageLabelAr="المعرض"
        pageLabelEn="Gallery"
        headlineAr="معرض"
        headlineEn="PHOTO"
        highlightAr="الصور."
        highlightEn="GALLERY."
        subtitleAr="صور حقيقية لفرع FITNESS ONE GYM في المنصورة، الدوحة — اضغط على أي صورة لعرضها بالحجم الكامل والتنقل بينها."
        subtitleEn="Authentic photographs from Al Mansoura, Doha — click any image to open the full-screen lightbox viewer."
      />

      <div className="border-b border-white/10 bg-[#0D0D0D] sticky top-16 sm:top-[72px] z-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max" role="tablist">
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = selected === cat.key;
              const count =
                cat.key === 'All'
                  ? gallery.length
                  : gallery.filter((i) => i.category === cat.key).length;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(cat.key)}
                  className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#FFC400] text-[#080808]'
                      : 'bg-[#171717] text-[#D8D8D8] hover:text-white'
                  }`}
                >
                  <span>{lang === 'ar' ? cat.labelAr : cat.labelEn}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#080808]/75' : 'text-[#9A9A9A]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => {
                const catMeta = GALLERY_CATEGORIES.find((c) => c.key === item.category);
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="bg-[#111111] border border-white/10 overflow-hidden flex flex-col"
                  >
                    <MediaImage
                      src={item.imageUrl}
                      alt={lang === 'ar' ? item.titleAr : item.titleEn}
                      preserveFull={!item.isBranchPhoto}
                      onInspect={() => onInspect(item, filtered)}
                      showInspectHint
                      className="aspect-[4/3] w-full"
                    />
                    <div className="p-5 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-[#9A9A9A]">
                        <span className="text-[#FFC400]">
                          {catMeta ? (lang === 'ar' ? catMeta.labelAr : catMeta.labelEn) : item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {item.isBranchPhoto
                            ? lang === 'ar'
                              ? 'صورة الفرع'
                              : 'Branch photo'
                            : lang === 'ar'
                              ? 'مادة رسمية'
                              : 'Official graphic'}
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {lang === 'ar' ? item.titleAr : item.titleEn}
                      </h3>
                      <p className="text-xs text-[#D8D8D8] leading-relaxed">
                        {lang === 'ar' ? item.captionAr : item.captionEn}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
