import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  PAINT_OPTIONS,
  SHOWROOM_ANGLES,
  SLATE_PREVIEW_ANGLE,
  type HotspotItem,
} from '../data/vehicleData';
import { ResilientImage } from './ResilientImage';

export function MultiAngleShowroom() {
  const [selectedColor, setSelectedColor] = useState<'carmine' | 'slate'>('carmine');
  const [angleIndex, setAngleIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [autoCycle, setAutoCycle] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<HotspotItem | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    startPanX: number;
    startPanY: number;
    accumulatedDeltaX: number;
  } | null>(null);

  const currentAngle =
    selectedColor === 'slate' ? SLATE_PREVIEW_ANGLE : SHOWROOM_ANGLES[angleIndex];

  // Auto-cycle angles in Carmine Red mode
  useEffect(() => {
    if (!autoCycle || selectedColor !== 'carmine' || activeHotspot) return;
    const timer = window.setInterval(() => {
      setAngleIndex((prev) => (prev + 1) % SHOWROOM_ANGLES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoCycle, selectedColor, activeHotspot]);

  // Listen to native fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setActiveHotspot(null);
  };

  const handleSelectAngle = (idx: number) => {
    setSelectedColor('carmine');
    setAngleIndex(idx);
    setActiveHotspot(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleSelectColor = (colorId: 'carmine' | 'slate') => {
    setSelectedColor(colorId);
    setAutoCycle(false);
    setActiveHotspot(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const focusOnHotspot = (hotspot: HotspotItem) => {
    setAutoCycle(false);
    setActiveHotspot(hotspot);
    const targetZoom = hotspot.focusZoom;
    setZoom(targetZoom);
    // Shift image pan percentage so hotspot centers comfortably inside viewport
    const offsetX = (50 - hotspot.x) * 0.6;
    const offsetY = (50 - hotspot.y) * 0.6;
    setPan({ x: offsetX, y: offsetY });
  };

  const handleZoomChange = (delta: number) => {
    setZoom((prev) => {
      const next = Math.max(1, Math.min(2.2, Number((prev + delta).toFixed(2))));
      if (next === 1) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  };

  const toggleFullscreen = async () => {
    if (!stageContainerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await stageContainerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen unavailable in restricted iframes — toggle expanded theater class fallback
      setIsFullscreen((prev) => !prev);
    }
  };

  // Dragging: pan when zoomed > 1, or scrub angles horizontally when zoom === 1
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
      accumulatedDeltaX: 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.clientX;
    const dy = e.clientY - dragStartRef.current.clientY;

    if (zoom > 1) {
      const rect = e.currentTarget.getBoundingClientRect();
      const maxPan = ((zoom - 1) / zoom) * 45;
      const nextX = Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.startPanX + (dx / rect.width) * 100));
      const nextY = Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.startPanY + (dy / rect.height) * 100));
      setPan({ x: nextX, y: nextY });
    } else if (selectedColor === 'carmine') {
      const deltaSinceStep = dx - dragStartRef.current.accumulatedDeltaX;
      if (Math.abs(deltaSinceStep) >= 95) {
        const direction = deltaSinceStep > 0 ? 1 : -1;
        dragStartRef.current.accumulatedDeltaX = dx;
        setActiveHotspot(null);
        setAngleIndex((prev) => (prev + direction + SHOWROOM_ANGLES.length) % SHOWROOM_ANGLES.length);
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    dragStartRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (selectedColor === 'carmine') {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSelectAngle((angleIndex + 1) % SHOWROOM_ANGLES.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSelectAngle((angleIndex - 1 + SHOWROOM_ANGLES.length) % SHOWROOM_ANGLES.length);
      }
    }
    if (e.key === 'Escape' && activeHotspot) {
      resetView();
    }
  };

  return (
    <section
      id="showroom"
      className="border-t border-white/10 bg-[#121216] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-400">
              02. Visualização Multiângulo Interativa <span aria-hidden="true">·</span> Hotspots
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold uppercase leading-[1.02] tracking-tight text-white [text-wrap:balance]">
              Explore cada ângulo e componente do 911 Carrera GTS
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Arraste horizontalmente sobre a imagem para alternar entre os ângulos reais de estúdio, aproxime com o zoom ou clique nos pontos interativos para inspecionar os componentes originais.
            </p>
          </div>

          {/* Paint Color Selector */}
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="text-xs font-medium text-zinc-400">
              Cor da carroceria: <strong className="text-zinc-100">{PAINT_OPTIONS.find((p) => p.id === selectedColor)?.name}</strong>
            </span>
            <div className="flex items-center gap-2 border border-white/10 bg-[#09090b] p-1.5">
              {PAINT_OPTIONS.map((paint) => {
                const isSelected = selectedColor === paint.id;
                return (
                  <button
                    key={paint.id}
                    type="button"
                    onClick={() => handleSelectColor(paint.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[40px] items-center gap-2.5 px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#1c1c22] text-white border border-white/20'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 rounded-full border border-white/30"
                      style={{ backgroundColor: paint.swatchHex }}
                    />
                    {paint.name}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-zinc-500">
              {PAINT_OPTIONS.find((p) => p.id === selectedColor)?.note}
            </span>
          </div>
        </div>

        {/* Interactive Multi-Angle Stage */}
        <div
          ref={stageContainerRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Visualizador multiângulo do Porsche 911 Carrera GTS. Use as setas esquerda e direita para alternar ângulos."
          className={`mt-8 border border-white/12 bg-[#09090b] ${
            isFullscreen ? 'fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-6' : 'relative'
          }`}
        >
          {/* Top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <span className="font-medium text-white">{currentAngle.label}</span>
              <span aria-hidden="true" className="text-zinc-600">
                /
              </span>
              <span className="font-mono text-zinc-400 tabular-nums">
                Zoom {zoom.toFixed(1)}x
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {selectedColor === 'carmine' && (
                <button
                  type="button"
                  onClick={() => setAutoCycle((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap"
                >
                  {autoCycle ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#d4262e]" aria-hidden="true" />
                      Pausar rotação
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      Alternância automática
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => handleZoomChange(-0.25)}
                disabled={zoom <= 1}
                aria-label="Reduzir zoom"
                className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-white/10 text-zinc-300 transition-colors hover:border-white/30 hover:text-white disabled:opacity-40"
              >
                <ZoomOut className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => handleZoomChange(0.25)}
                disabled={zoom >= 2.2}
                aria-label="Ampliar zoom"
                className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-white/10 text-zinc-300 transition-colors hover:border-white/30 hover:text-white disabled:opacity-40"
              >
                <ZoomIn className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={resetView}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Restaurar
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{isFullscreen ? 'Fechar' : 'Tela cheia'}</span>
              </button>
            </div>
          </div>

          {/* Viewport canvas with synchronized Hotspots */}
          <div className="relative grid lg:grid-cols-12">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative overflow-hidden bg-[#09090b] select-none ${
                activeHotspot ? 'lg:col-span-8' : 'lg:col-span-12'
              } ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : selectedColor === 'carmine' ? 'cursor-ew-resize' : 'cursor-default'}`}
            >
              <div
                className="relative aspect-video w-full transition-transform duration-300 ease-out will-change-transform"
                style={{
                  transform: `scale(${zoom}) translate3d(${pan.x}%, ${pan.y}%, 0px)`,
                  transformOrigin: '50% 50%',
                }}
              >
                <ResilientImage
                  src={currentAngle.image}
                  alt={currentAngle.alt}
                  draggable={false}
                  className="h-full w-full object-cover object-center"
                />

                {/* Hotspots anchored in image coordinate space so they follow zoom/pan/resize */}
                {currentAngle.hotspots.map((spot, idx) => {
                  const isActive = activeHotspot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => (isActive ? resetView() : focusOnHotspot(spot))}
                      aria-label={`Inspecionar ${spot.label}`}
                      aria-expanded={isActive}
                      style={{
                        left: `${spot.x}%`,
                        top: `${spot.y}%`,
                        transform: `translate(-50%, -50%) scale(${(1 / Math.sqrt(zoom)).toFixed(3)})`,
                      }}
                      className={`group absolute z-20 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? 'border-white bg-[#b81d24] text-white shadow-[0_0_0_6px_rgba(184,29,36,0.32)]'
                          : 'border-white/70 bg-[#09090b]/80 text-white hover:scale-110 hover:border-white hover:bg-[#b81d24]'
                      }`}
                    >
                      <span className="font-mono text-xs font-semibold tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 bg-[#09090b]/95 px-2.5 py-1 text-[11px] font-medium text-white border border-white/15 whitespace-nowrap group-hover:block">
                        {spot.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Angle Floating Controls for Carmine */}
              {selectedColor === 'carmine' && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectAngle(
                        (angleIndex - 1 + SHOWROOM_ANGLES.length) % SHOWROOM_ANGLES.length
                      )
                    }
                    aria-label="Ângulo anterior"
                    className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/15 bg-[#09090b]/75 text-white transition-colors hover:bg-[#b81d24]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectAngle((angleIndex + 1) % SHOWROOM_ANGLES.length)}
                    aria-label="Próximo ângulo"
                    className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/15 bg-[#09090b]/75 text-white transition-colors hover:bg-[#b81d24]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Active Hotspot Detail Drawer */}
            {activeHotspot && (
              <aside className="flex flex-col justify-between border-t border-white/10 bg-[#121216] p-6 lg:col-span-4 lg:border-l lg:border-t-0">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#d4262e]">
                      {activeHotspot.category}
                    </span>
                    <button
                      type="button"
                      onClick={resetView}
                      aria-label="Fechar detalhe do componente"
                      className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-zinc-400 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold uppercase text-white">
                    {activeHotspot.label}
                  </h3>

                  <div className="mt-4 overflow-hidden border border-white/10 bg-[#09090b]">
                    <ResilientImage
                      src={activeHotspot.detailImage}
                      alt={activeHotspot.detailAlt}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {activeHotspot.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = currentAngle.hotspots.findIndex((h) => h.id === activeHotspot.id);
                      const nextSpot =
                        currentAngle.hotspots[(idx + 1) % currentAngle.hotspots.length];
                      focusOnHotspot(nextSpot);
                    }}
                    className="text-xs font-semibold uppercase tracking-wider text-white hover:text-[#d4262e]"
                  >
                    Próximo componente →
                  </button>
                  <button
                    type="button"
                    onClick={resetView}
                    className="text-xs text-zinc-400 hover:text-white"
                  >
                    Voltar à vista geral
                  </button>
                </div>
              </aside>
            )}
          </div>

          {/* Bottom Angle Strip & Hotspot quick list */}
          <div className="flex flex-col gap-4 border-t border-white/10 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            {selectedColor === 'carmine' ? (
              <div className="flex flex-wrap items-center gap-2">
                {SHOWROOM_ANGLES.map((angle, idx) => {
                  const isActive = idx === angleIndex;
                  return (
                    <button
                      key={angle.id}
                      type="button"
                      onClick={() => handleSelectAngle(idx)}
                      className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#b81d24] text-white'
                          : 'border border-white/10 bg-[#121216] text-zinc-300 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {angle.shortLabel}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-zinc-400">
                Visualização estúdio da cor Cinza Ardósia Neo em ângulo perspectiva frontal. Selecione Vermelho Carmim para alternar entre os 4 ângulos.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="text-zinc-500">Hotspots deste ângulo:</span>
              {currentAngle.hotspots.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => focusOnHotspot(spot)}
                  className={`px-2.5 py-1 transition-colors whitespace-nowrap ${
                    activeHotspot?.id === spot.id
                      ? 'text-white underline underline-offset-4 decoration-[#d4262e]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {idx + 1}. {spot.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
