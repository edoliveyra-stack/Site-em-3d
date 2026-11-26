import { useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { INTERIOR_HOTSPOTS, VEHICLE_ASSETS, type InteriorHotspot } from '../data/vehicleData';
import { ResilientImage } from './ResilientImage';

export function InteriorSection() {
  const [selectedSpot, setSelectedSpot] = useState<InteriorHotspot>(INTERIOR_HOTSPOTS[0]);
  const [zoomed, setZoomed] = useState(false);

  const handleSelectHotspot = (spot: InteriorHotspot) => {
    setSelectedSpot(spot);
    setZoomed(true);
  };

  const resetCabin = () => {
    setZoomed(false);
  };

  const panX = zoomed ? (50 - selectedSpot.x) * 0.52 : 0;
  const panY = zoomed ? (50 - selectedSpot.y) * 0.52 : 0;

  return (
    <section
      id="interior"
      className="border-t border-white/10 bg-[#09090b] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-400">
              03. Interior e Conforto <span aria-hidden="true">·</span> Cabine 992.2
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold uppercase leading-[1.02] tracking-tight text-white [text-wrap:balance]">
              Ergonomia esportiva orientada ao condutor
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Revestimento em Race-Tex e couro com costuras em Vermelho Carmim, volante GT Sport e o novo painel curvo totalmente digital de 12,65 polegadas.
          </p>
        </div>

        {/* Interactive Cabin Stage */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden border border-white/12 bg-[#121216]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-zinc-400">
                <span>Clique nos pontos da cabine para aproximar e inspecionar</span>
                {zoomed && (
                  <button
                    type="button"
                    onClick={resetCabin}
                    className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Visão completa
                  </button>
                )}
              </div>

              <div className="relative aspect-video w-full overflow-hidden">
                <div
                  className="relative h-full w-full transition-transform duration-500 ease-out will-change-transform"
                  style={{
                    transform: zoomed
                      ? `scale(1.65) translate3d(${panX}%, ${panY}%, 0px)`
                      : 'scale(1) translate3d(0%, 0%, 0px)',
                  }}
                >
                  <ResilientImage
                    src={VEHICLE_ASSETS.interiorCockpit}
                    alt="Cabine do Porsche 911 Carrera GTS 2025 com painel digital, volante GT Sport em Race-Tex e tela PCM"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />

                  {INTERIOR_HOTSPOTS.map((spot, idx) => {
                    const isActive = selectedSpot.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleSelectHotspot(spot)}
                        aria-label={`Inspecionar ${spot.label}`}
                        style={{
                          left: `${spot.x}%`,
                          top: `${spot.y}%`,
                          transform: `translate(-50%, -50%) scale(${zoomed ? 0.78 : 1})`,
                        }}
                        className={`absolute z-10 flex h-8 w-8 items-center justify-center rounded-full border text-xs font-mono font-semibold transition-all ${
                          isActive
                            ? 'border-white bg-[#b81d24] text-white shadow-[0_0_0_5px_rgba(184,29,36,0.35)]'
                            : 'border-white/75 bg-[#09090b]/80 text-white hover:bg-[#b81d24]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Selected Interior Detail + Component List */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#121216] p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#d4262e]">
                  {selectedSpot.category}
                </span>
                {zoomed && (
                  <button
                    type="button"
                    onClick={resetCabin}
                    aria-label="Restaurar visualização do interior"
                    className="text-zinc-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-white">
                {selectedSpot.label}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {selectedSpot.summary}
              </p>

              <div className="mt-5 overflow-hidden border border-white/10 bg-[#09090b]">
                <ResilientImage
                  src={selectedSpot.detailImage}
                  alt={selectedSpot.label}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Elementos da cabine
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {INTERIOR_HOTSPOTS.map((spot, idx) => {
                  const isActive = selectedSpot.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleSelectHotspot(spot)}
                      className={`flex items-center justify-between px-3 py-2 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-[#1c1c22] text-white font-semibold'
                          : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                      }`}
                    >
                      <span className="truncate">
                        {idx + 1}. {spot.label}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500 ml-2 shrink-0">
                        {isActive ? 'Ativo' : 'Ver'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
