import { useEffect, useRef, useState } from 'react';
import { TECHNICAL_SPECS } from '../data/vehicleData';

interface AnimatedNumberProps {
  target: number;
  unit?: string;
  decimals?: number;
  active: boolean;
}

function AnimatedNumber({ target, unit, decimals = 0, active }: AnimatedNumberProps) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!active || prefersReduced) {
      setDisplay(target);
      return;
    }

    let rafId: number;
    const duration = 850;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, active]);

  const formatted = display.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className="font-mono text-white tabular-nums">
      {formatted}
      {unit ? ` ${unit}` : ''}
    </span>
  );
}

const HIGHLIGHT_KPI = [
  { label: 'Potência Combinada', target: 541, unit: 'cv', decimals: 0 },
  { label: 'Torque Combinado', target: 610, unit: 'Nm', decimals: 0 },
  { label: '0–100 km/h', target: 3.0, unit: 's', decimals: 1 },
  { label: 'Porta-Malas Dianteiro', target: 128, unit: 'L', decimals: 0 },
];

export function SpecsSection() {
  const [activeTabId, setActiveTabId] = useState(TECHNICAL_SPECS[0].id);
  const [hasEntered, setHasEntered] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const currentCategory =
    TECHNICAL_SPECS.find((cat) => cat.id === activeTabId) || TECHNICAL_SPECS[0];

  return (
    <section
      id="ficha-tecnica"
      ref={sectionRef}
      className="border-t border-white/10 bg-[#09090b] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-400">
              05. Ficha Técnica Verificada <span aria-hidden="true">·</span> Porsche 911 Carrera GTS 2025
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold uppercase leading-[1.02] tracking-tight text-white [text-wrap:balance]">
              Dados oficiais de desempenho, dimensões e consumo
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-zinc-400">
            Especificações referentes ao Porsche 911 Carrera GTS Coupé (geração 992.2, ano-modelo 2025) em homologação europeia / padrão WLTP.
          </p>
        </div>

        {/* Animated numeric KPI highlight bar */}
        <div className="mt-10 grid grid-cols-2 border border-white/10 bg-[#121216] md:grid-cols-4">
          {HIGHLIGHT_KPI.map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`p-6 ${idx > 0 ? 'border-t border-white/10 md:border-l md:border-t-0' : ''}`}
            >
              <span className="block text-xs uppercase tracking-wider text-zinc-400">
                {kpi.label}
              </span>
              <div className="mt-2 font-display text-4xl font-bold">
                <AnimatedNumber
                  target={kpi.target}
                  unit={kpi.unit}
                  decimals={kpi.decimals}
                  active={hasEntered}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Categorias da ficha técnica"
          className="mt-10 flex flex-wrap gap-2 border-b border-white/10 pb-4"
        >
          {TECHNICAL_SPECS.map((category) => {
            const isSelected = category.id === activeTabId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTabId(category.id)}
                className={`min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#b81d24] text-white'
                    : 'border border-white/10 bg-[#121216] text-zinc-300 hover:border-white/30 hover:text-white'
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Tabular Specifications Table */}
        <div role="tabpanel" className="mt-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              {currentCategory.title}
            </h3>
            <p className="text-xs text-zinc-400">{currentCategory.subtitle}</p>
          </div>

          <dl className="divide-y divide-white/10 border-y border-white/10">
            {currentCategory.rows.map((row) => (
              <div
                key={row.label}
                className="grid gap-2 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <dt className="text-sm text-zinc-400 sm:col-span-5">{row.label}</dt>
                <dd className="font-mono text-sm font-medium text-white tabular-nums sm:col-span-7 sm:text-right">
                  {row.numericTarget !== undefined ? (
                    <AnimatedNumber
                      target={row.numericTarget}
                      unit={row.unit}
                      decimals={row.decimals ?? 0}
                      active={hasEntered}
                    />
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
