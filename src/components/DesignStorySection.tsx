import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VEHICLE_ASSETS } from '../data/vehicleData';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

const KEY_METRICS = [
  { label: 'Potência Combinada', value: '541 cv', detail: '398 kW · Sistema T-Hybrid' },
  { label: 'Aceleração 0–100 km/h', value: '3,0 s', detail: 'Pacote Sport Chrono de série' },
  { label: 'Velocidade Máxima', value: '312 km/h', detail: 'Em pista fechada' },
  { label: 'Torque Combinado', value: '610 Nm', detail: 'Resposta imediata do eTurbo' },
];

export function DesignStorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.design-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { scale: 1.08, y: 20 },
          {
            scale: 1,
            y: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="design"
      ref={sectionRef}
      className="border-t border-white/10 bg-[#09090b] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="design-reveal font-mono text-xs tracking-[0.16em] uppercase text-zinc-400">
                01. Design Externo <span aria-hidden="true">·</span> Aerodinâmica Ativa
              </p>
              <h2 className="design-reveal mt-4 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold uppercase leading-[1.02] tracking-tight text-white [text-wrap:balance]">
                Forma esculpida pelo fluxo de ar e pela herança 911
              </h2>
              <p className="design-reveal mt-5 text-base leading-relaxed text-zinc-300">
                Na geração 992.2, o 911 Carrera GTS adota entradas dianteiras redesenhadas com cinco aletas verticais ativas que regulam a passagem de ar em tempo real. Todos os elementos de iluminação frontal passam a integrar o conjunto HD Matrix LED, mantendo a silhueta limpa e funcional.
              </p>
              <p className="design-reveal mt-4 text-base leading-relaxed text-zinc-400">
                Na traseira, os para-lamas alargados abrigam rodas forjadas de 21 polegadas com fixação central e a faixa luminosa contínua em LED com o emblema Porsche integrado.
              </p>
            </div>

            <div className="design-reveal mt-8 border-t border-white/10 pt-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="block font-mono text-xs text-zinc-500 uppercase">
                    Coeficiente Cx
                  </span>
                  <span className="mt-1 block font-mono text-2xl font-medium text-white tabular-nums">
                    0,27
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs text-zinc-500 uppercase">
                    Rebaixo PASM Sport
                  </span>
                  <span className="mt-1 block font-mono text-2xl font-medium text-white tabular-nums">
                    -10 mm
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[320px] overflow-hidden border border-white/10 bg-[#121216]">
              <div ref={imageWrapRef} className="h-full w-full will-change-transform">
                <ResilientImage
                  src={VEHICLE_ASSETS.angleSideCarmine}
                  alt="Perfil lateral do Porsche 911 Carrera GTS 2025 em Vermelho Carmim"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Verified KPI strip in full-width row below 2-column split */}
        <div className="design-reveal mt-12 grid grid-cols-2 border-t border-white/10 pt-8 md:grid-cols-4 gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="border-white/10">
              <p className="text-xs font-medium tracking-wide uppercase text-zinc-400">
                {metric.label}
              </p>
              <p className="mt-2 font-display text-4xl font-bold text-white tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-zinc-500">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
