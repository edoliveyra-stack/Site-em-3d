import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/vehicleData';
import { ResilientImage } from './ResilientImage';

type FilterType = 'todas' | 'exterior' | 'interior' | 'detalhes';

const FILTERS: { id: FilterType; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'detalhes', label: 'Detalhes' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<FilterType>('todas');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState(false);

  const visibleItems: GalleryItem[] =
    filter === 'todas'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
        setLightboxZoom(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxZoom(false);
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxZoom(false);
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visibleItems.length]);

  const handleFilterChange = (nextFilter: FilterType) => {
    setFilter(nextFilter);
    setActiveIndex(null);
    setLightboxZoom(false);
  };

  return (
    <section
      id="galeria"
      className="border-t border-white/10 bg-[#121216] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-400">
              06. Galeria Fotográfica
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold uppercase leading-[1.02] tracking-tight text-white [text-wrap:balance]">
              Estúdio, cabine e detalhes em alta definição
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar galeria por categoria"
            className="flex flex-wrap gap-1.5 border border-white/10 bg-[#09090b] p-1"
          >
            {FILTERS.map((f) => {
              const isSelected = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleFilterChange(f.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#b81d24] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Asymmetric Photographic Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const isHeroSpan = idx === 0 && visibleItems.length >= 4;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setLightboxZoom(false);
                }}
                className={`group relative overflow-hidden border border-white/10 bg-[#09090b] text-left transition-colors hover:border-white/30 ${
                  isHeroSpan ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/25 to-transparent"
                  />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/20 bg-[#09090b]/75 text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {item.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#09090b]/96 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#d4262e]">
                {activeItem.categoryLabel} <span aria-hidden="true">·</span>{' '}
                {(activeIndex ?? 0) + 1} / {visibleItems.length}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                {activeItem.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLightboxZoom((z) => !z)}
                aria-label={lightboxZoom ? 'Reduzir ampliação' : 'Ampliar fotografia'}
                className="inline-flex h-11 items-center gap-2 border border-white/15 px-3.5 text-xs font-medium text-zinc-200 hover:border-white/35"
              >
                {lightboxZoom ? (
                  <>
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                    1.0x
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    Ampliar
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(null);
                  setLightboxZoom(false);
                }}
                aria-label="Fechar galeria em tela cheia"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-zinc-200 hover:border-white/35 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setLightboxZoom(false);
                setActiveIndex((prev) =>
                  prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
                );
              }}
              aria-label="Imagem anterior"
              className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center border border-white/20 bg-[#09090b]/80 text-white hover:bg-[#b81d24]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="max-h-[72vh] max-w-5xl overflow-hidden border border-white/10 bg-[#121216]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title}
                className={`max-h-[72vh] w-auto object-contain transition-transform duration-300 ${
                  lightboxZoom ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={() => setLightboxZoom((z) => !z)}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setLightboxZoom(false);
                setActiveIndex((prev) =>
                  prev === null ? null : (prev + 1) % visibleItems.length
                );
              }}
              aria-label="Próxima imagem"
              className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center border border-white/20 bg-[#09090b]/80 text-white hover:bg-[#b81d24]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p className="border-t border-white/10 pt-3 text-center text-sm text-zinc-300">
            {activeItem.caption}
          </p>
        </div>
      )}
    </section>
  );
}
