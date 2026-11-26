import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Compass, FileText } from 'lucide-react';
import { VEHICLE_ASSETS, VEHICLE_IDENTITY } from '../data/vehicleData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const stageRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const carLayerRef = useRef<HTMLDivElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const glowLayerRef = useRef<HTMLDivElement | null>(null);

  const [motionEnabled, setMotionEnabled] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => {
      setPrefersReduced(mq.matches);
      if (mq.matches) {
        setMotionEnabled(false);
      }
    };
    updatePreference();
    mq.addEventListener('change', updatePreference);
    return () => mq.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const active = motionEnabled && !prefersReduced;

    const resetLayers = () => {
      if (bgLayerRef.current) bgLayerRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      if (carLayerRef.current) {
        carLayerRef.current.style.transform =
          'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)';
      }
      if (textLayerRef.current) textLayerRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      if (glowLayerRef.current) {
        glowLayerRef.current.style.transform = 'translate3d(-50%, -50%, 0px)';
      }
    };

    if (!active) {
      targetRef.current = { x: 0, y: 0 };
      currentRef.current = { x: 0, y: 0 };
      resetLayers();
      return;
    }

    let mounted = true;
    const animate = () => {
      if (!mounted) return;
      const cur = currentRef.current;
      const tgt = targetRef.current;

      // Smooth inertia & damping
      cur.x += (tgt.x - cur.x) * 0.085;
      cur.y += (tgt.y - cur.y) * 0.085;

      const rx = -cur.y * 5; // Up to 5 degrees vertical rotation
      const ry = cur.x * 10; // Up to 10 degrees horizontal rotation

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(${(-cur.x * 12).toFixed(2)}px, ${(-cur.y * 6).toFixed(2)}px, 0px) scale(1.03)`;
      }

      if (carLayerRef.current) {
        carLayerRef.current.style.transform = `translate3d(${(cur.x * 26).toFixed(2)}px, ${(cur.y * 13).toFixed(2)}px, 0px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      if (textLayerRef.current) {
        textLayerRef.current.style.transform = `translate3d(${(-cur.x * 16).toFixed(2)}px, ${(-cur.y * 8).toFixed(2)}px, 0px)`;
      }

      if (glowLayerRef.current) {
        const glowX = 50 + cur.x * 18;
        const glowY = 46 + cur.y * 12;
        glowLayerRef.current.style.transform = `translate3d(calc(${glowX.toFixed(2)}vw - 50%), calc(${glowY.toFixed(2)}% - 50%), 0px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      mounted = false;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [motionEnabled, prefersReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!motionEnabled || prefersReduced || e.pointerType === 'touch') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    };
  };

  const handlePointerLeave = () => {
    targetRef.current = { x: 0, y: 0 };
  };

  return (
    <section
      id="topo"
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="perspective-showroom relative flex min-h-[calc(100svh-73px)] flex-col justify-between overflow-hidden bg-[#09090b]"
    >
      {/* Background architectural layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-75 will-change-transform"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(184,29,36,0.14),transparent_60%)]" />
      </div>

      {/* Dynamic studio spotlight */}
      <div
        ref={glowLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-[520px] w-[760px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,rgba(184,29,36,0.12)_35%,transparent_72%)] blur-3xl will-change-transform"
      />

      {/* Vehicle focal 3D parallax stage */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 pb-8 pt-10 lg:pt-14">
        <div
          ref={textLayerRef}
          className="relative z-20 max-w-3xl will-change-transform"
        >
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-zinc-400">
            {VEHICLE_IDENTITY.brand} <span aria-hidden="true">·</span> {VEHICLE_IDENTITY.year}{' '}
            <span aria-hidden="true">·</span> {VEHICLE_IDENTITY.generation}{' '}
            <span aria-hidden="true">·</span> {VEHICLE_IDENTITY.primaryColor}
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.85rem,6.4vw,5.5rem)] font-bold uppercase leading-[0.94] tracking-tight text-white [text-wrap:balance]">
            911 Carrera GTS
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            A precisão histórica do seis cilindros boxer encontra a resposta instantânea do novo sistema T-Hybrid de 541 cv.
          </p>
        </div>

        {/* Hero Vehicle Composition */}
        <div className="relative my-6 flex items-center justify-center lg:my-2">
          <div
            ref={carLayerRef}
            className="relative w-full max-w-6xl will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="relative overflow-hidden border border-white/10 bg-[#121216] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.9)]">
              <ResilientImage
                src={VEHICLE_ASSETS.heroCarmine}
                alt="Porsche 911 Carrera GTS 2025 na cor Vermelho Carmim em showroom arquitetônico"
                fallbackTitle="Porsche 911 Carrera GTS 2025"
                className="aspect-video w-full object-cover object-center"
              />
              {/* Measured cinematic scrims for depth and text contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/85 via-transparent to-[#09090b]/35"
              />
            </div>
          </div>
        </div>

        {/* Bottom action bar & scroll cue */}
        <div className="relative z-20 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#showroom"
              className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#b81d24] px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#d4262e] whitespace-nowrap"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explorar o Veículo
            </a>
            <a
              href="#conversao"
              className="inline-flex min-h-[44px] items-center gap-2.5 border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold tracking-wide text-zinc-100 transition-colors hover:border-white/40 hover:bg-white/10 whitespace-nowrap"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Solicitar Proposta
            </a>
          </div>

          <div className="flex items-center justify-between gap-6 sm:justify-end">
            {!prefersReduced && (
              <button
                type="button"
                onClick={() => setMotionEnabled((prev) => !prev)}
                className="text-xs font-medium text-zinc-400 underline-offset-4 transition-colors hover:text-zinc-200 hover:underline whitespace-nowrap"
              >
                {motionEnabled ? 'Pausar perspectiva 3D' : 'Ativar perspectiva 3D'}
              </button>
            )}
            <a
              href="#design"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-zinc-400 transition-colors hover:text-white whitespace-nowrap"
            >
              Role para explorar
              <ArrowDown className="h-3.5 w-3.5 text-[#d4262e]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
