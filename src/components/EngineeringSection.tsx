import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VEHICLE_ASSETS } from '../data/vehicleData';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

const ENGINEERING_CHAPTERS = [
  {
    index: '01. Tecnologia & Conectividade',
    title: 'Cockpit digital de 12,65" e óptica HD Matrix LED',
    description:
      'O novo quadro de instrumentos curvo substitui os mostradores analógicos por sete layouts configuráveis, incluindo o clássico conta-giros central. A central PCM de 10,9 polegadas integra Apple CarPlay sem fio e aplicativos nativos, enquanto os faróis HD Matrix LED adaptam a distribuição de luz por pixel sem ofuscar outros veículos.',
    metrics: [
      { label: 'Painel curvo', value: '12,65"' },
      { label: 'Tela central PCM', value: '10,9"' },
    ],
    image: VEHICLE_ASSETS.detailHeadlight,
    alt: 'Farol HD Matrix LED com quatro pontos luminosos do Porsche 911 Carrera GTS',
  },
  {
    index: '02. Motor & Desempenho T-Hybrid',
    title: 'Boxer 3,6 litros com eTurbo elétrico e 541 cv',
    description:
      'Desenvolvido para resposta imediata sem necessidade de recarga externa, o sistema T-Hybrid combina o novo motor boxer de 3,6 litros (485 cv) a um turbocompressor acionado eletricamente e a um motor elétrico integrado ao câmbio PDK de 8 marchas. A bateria leve de 400 V e 1,9 kWh garante entrega contínua de 610 Nm de torque.',
    metrics: [
      { label: 'Potência total', value: '541 cv' },
      { label: 'Rotação máxima', value: '7.500 rpm' },
    ],
    image: VEHICLE_ASSETS.detailRearExhaust,
    alt: 'Escapamento esportivo central e difusor traseiro do sistema T-Hybrid',
  },
  {
    index: '03. Dinâmica de Chassi & Segurança',
    title: 'PASM Sport, eixo traseiro esterçante e assistência ativa',
    description:
      'O chassi GTS traz suspensão adaptativa PASM Sport rebaixada em 10 mm e esterçamento do eixo traseiro de série para máxima agilidade em curvas. Na segurança ativa, inclui frenagem autônoma Warn and Brake Assist, assistente de faixa, monitoramento de ponto cego, câmeras Surround View 360° e Porsche Stability Management (PSM).',
    metrics: [
      { label: 'Suspensão', value: 'PASM -10 mm' },
      { label: 'Câmeras', value: '360° Surround' },
    ],
    image: VEHICLE_ASSETS.detailWheel,
    alt: 'Roda forjada center-lock de 21 polegadas com freios perfurados e pinça vermelha',
  },
];

export function EngineeringSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.eng-chapter').forEach((chapter) => {
        gsap.from(chapter, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: chapter,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="engenharia"
      ref={sectionRef}
      className="border-t border-white/10 bg-[#121216] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-400">
            04. Tecnologia, Powertrain & Segurança
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold uppercase leading-[1.02] tracking-tight text-white [text-wrap:balance]">
            Engenharia T-Hybrid aplicada à precisão dinâmica
          </h2>
        </div>

        <div className="mt-14 space-y-16">
          {ENGINEERING_CHAPTERS.map((chapter, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={chapter.index}
                className="eng-chapter grid items-stretch gap-8 border-t border-white/10 pt-12 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`flex flex-col justify-between lg:col-span-6 ${
                    isEven ? 'lg:order-2' : ''
                  }`}
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#d4262e]">
                      {chapter.index}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-white [text-wrap:balance]">
                      {chapter.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-zinc-300">
                      {chapter.description}
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
                    {chapter.metrics.map((metric) => (
                      <div key={metric.label}>
                        <span className="block text-xs uppercase tracking-wider text-zinc-500">
                          {metric.label}
                        </span>
                        <span className="mt-1 block font-mono text-2xl font-medium text-white tabular-nums">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : ''}`}>
                  <div className="h-full overflow-hidden border border-white/10 bg-[#09090b]">
                    <ResilientImage
                      src={chapter.image}
                      alt={chapter.alt}
                      loading="lazy"
                      className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
