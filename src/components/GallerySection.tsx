import { useEffect, useState, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
  type RoutePath,
  toHref,
} from '../data/agapeData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  id?: string;
  heading?: string;
  subheading?: string;
  filterService?: 'ketering' | 'proslave' | 'slatki-sto';
  showCategoryTabs?: boolean;
  initialCount?: number;
  onNavigate?: (path: RoutePath, hash?: string) => void;
}

export function GallerySection({
  id = 'galerija',
  heading = 'Galerija događaja',
  subheading = 'Pogledajte kako izgledaju postavke, trpeze i slatki stolovi koje pripremamo za proslave u Mladenovcu i okolini.',
  filterService,
  showCategoryTabs = true,
  initialCount = 12,
  onNavigate,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Sve');
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo<GalleryItem[]>(() => {
    if (filterService) {
      return GALLERY_ITEMS.filter((item) => item.serviceTag === filterService);
    }
    if (activeCategory === 'Sve') {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory, filterService]);

  const displayedItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount],
  );

  const hasMore = displayedItems.length < filteredItems.length;

  useEffect(() => {
    setVisibleCount(initialCount);
  }, [activeCategory, initialCount]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id={id} className="py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.2] font-semibold text-[#3D2B1F]">
            {heading}
          </h2>
          <p className="mt-3 text-[17px] text-[#6B5B4E] leading-relaxed">{subheading}</p>
        </div>

        {/* Interactive Category Tabs */}
        {showCategoryTabs && !filterService && (
          <div
            role="tablist"
            aria-label="Filter galerije po tipu događaja"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 min-h-[42px] text-[15px] font-medium rounded-[4px] border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#3D2B1F] text-[#FDFBF7] border-[#3D2B1F]'
                      : 'bg-[#FDFBF7] text-[#3D2B1F] border-[#E5DBC9] hover:border-[#B88A3E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* 4:3 Photo Grid */}
        <div
          aria-label="Fotografije — prevucite prstom za još"
          className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0">
          {displayedItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group w-[80%] shrink-0 snap-start sm:w-auto sm:shrink bg-[#FDFBF7] rounded-[8px] border border-[#E8DFD0] shadow-[0_1px_3px_rgba(61,43,31,0.05)] overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE7D8] text-left cursor-zoom-in block"
                aria-label={`Uvećaj fotografiju: ${item.alt}`}
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  objectPosition={item.objectPosition}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="px-4 py-3 flex items-baseline justify-between gap-3">
                <span className="text-[14px] text-[#3D2B1F] leading-snug">{item.caption}</span>
                <span className="text-[12px] text-[#6B5B4E] whitespace-nowrap shrink-0">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Load more or link back to full gallery */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="hidden sm:inline-flex items-center justify-center min-h-[50px] px-7 text-[16px] font-medium text-[#3D2B1F] bg-transparent border border-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFBF7] rounded-[4px] transition-colors duration-150 cursor-pointer"
            >
              Prikaži još ({filteredItems.length - displayedItems.length})
            </button>
          )}

          {filterService && onNavigate && (
            <a
              href={toHref("/#galerija")}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'galerija');
              }}
              className="inline-flex items-center gap-2 text-[16px] font-medium text-[#3D2B1F] hover:text-[#B88A3E] underline decoration-[#B88A3E] underline-offset-4 transition-colors"
            >
              <span>Pogledajte kompletnu galeriju svih događaja</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
          )}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Uvećan prikaz fotografije"
          className="fixed inset-0 z-50 bg-[#231811]/92 flex items-center justify-center p-4 sm:p-8 agape-fade"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FDFBF7] rounded-[8px] overflow-hidden border border-[#E5DBC9]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5DBC9]">
              <div className="text-[14px] text-[#6B5B4E] tabular-nums">
                <span>{activeLightboxItem.category}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Zatvori pregled fotografije"
                className="inline-flex items-center justify-center w-10 h-10 text-[#3D2B1F] hover:text-[#B88A3E] rounded-[4px] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative h-[62vh] sm:h-[68vh] bg-[#1F150F] flex items-center justify-center overflow-hidden">
              <ResilientImage
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                loading="eager"
                className="max-h-full max-w-full w-auto h-auto object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                      )
                    }
                    aria-label="Prethodna fotografija"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[4px] bg-[#FDFBF7]/92 hover:bg-[#FDFBF7] text-[#3D2B1F] flex items-center justify-center border border-[#E5DBC9] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Sledeća fotografija"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[4px] bg-[#FDFBF7]/92 hover:bg-[#FDFBF7] text-[#3D2B1F] flex items-center justify-center border border-[#E5DBC9] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 text-[15px] text-[#3D2B1F]">
              {activeLightboxItem.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
