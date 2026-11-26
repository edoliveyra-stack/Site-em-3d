import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, FileText, MessageSquare } from 'lucide-react';
import { VEHICLE_ASSETS, VEHICLE_IDENTITY } from '../data/vehicleData';
import { ResilientImage } from './ResilientImage';

type InquiryIntent = 'proposta' | 'test-drive' | 'consultor';

const INTENT_CONFIG: Record<
  InquiryIntent,
  {
    buttonLabel: string;
    heading: string;
    submitLabel: string;
    successMessage: string;
  }
> = {
  proposta: {
    buttonLabel: 'Solicitar Proposta',
    heading: 'Solicitação demonstrativa de proposta',
    submitLabel: 'Registrar interesse de proposta',
    successMessage:
      'Simulação concluída: sua solicitação demonstrativa de proposta para o Porsche 911 Carrera GTS 2025 foi registrada apenas nesta sessão de demonstração.',
  },
  'test-drive': {
    buttonLabel: 'Agendar Test Drive',
    heading: 'Agendamento demonstrativo de test drive',
    submitLabel: 'Simular agendamento de test drive',
    successMessage:
      'Simulação concluída: seu pedido demonstrativo de test drive foi validado localmente. Nenhum dado pessoal foi enviado.',
  },
  consultor: {
    buttonLabel: 'Falar com Consultor',
    heading: 'Contato demonstrativo com consultor',
    submitLabel: 'Simular envio ao consultor',
    successMessage:
      'Simulação concluída: a solicitação demonstrativa de atendimento foi exibida com sucesso em ambiente de teste.',
  },
};

export function ConversionSection() {
  const [intent, setIntent] = useState<InquiryIntent>('proposta');
  const [name, setName] = useState('');
  const [contactChannel, setContactChannel] = useState('');
  const [preferredColor, setPreferredColor] = useState('Vermelho Carmim');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelectIntent = (nextIntent: InquiryIntent) => {
    setIntent(nextIntent);
    setSubmitted(false);
    setError(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Informe um nome ou apelido fictício com pelo menos 2 caracteres para teste.');
      return;
    }
    if (contactChannel.trim().length < 4 || !contactChannel.includes('@')) {
      setError('Informe um e-mail demonstrativo válido (ex.: visitante@exemplo.com).');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <section
      id="conversao"
      className="border-t border-white/10 bg-[#09090b] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Final Vehicle Presentation */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-400">
              07. Atendimento & Demonstração Comercial
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold uppercase leading-[1.02] tracking-tight text-white [text-wrap:balance]">
              {VEHICLE_IDENTITY.brand} {VEHICLE_IDENTITY.model} {VEHICLE_IDENTITY.year}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300">
              Escolha o formato de atendimento abaixo para simular uma solicitação comercial neste showroom digital. Valores, condições financeiras e disponibilidade dependem de consulta direta à rede oficial autorizada.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleSelectIntent('proposta')}
                className={`inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  intent === 'proposta'
                    ? 'bg-[#b81d24] text-white'
                    : 'border border-white/15 bg-[#121216] text-zinc-200 hover:border-white/35'
                }`}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                {INTENT_CONFIG.proposta.buttonLabel}
              </button>

              <button
                type="button"
                onClick={() => handleSelectIntent('test-drive')}
                className={`inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  intent === 'test-drive'
                    ? 'bg-[#b81d24] text-white'
                    : 'border border-white/15 bg-[#121216] text-zinc-200 hover:border-white/35'
                }`}
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {INTENT_CONFIG['test-drive'].buttonLabel}
              </button>

              <button
                type="button"
                onClick={() => handleSelectIntent('consultor')}
                className={`inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  intent === 'consultor'
                    ? 'bg-[#b81d24] text-white'
                    : 'border border-white/15 bg-[#121216] text-zinc-200 hover:border-white/35'
                }`}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                {INTENT_CONFIG.consultor.buttonLabel}
              </button>
            </div>

            <div className="mt-8 overflow-hidden border border-white/10 bg-[#121216]">
              <ResilientImage
                src={VEHICLE_ASSETS.angleRearCarmine}
                alt="Porsche 911 Carrera GTS 2025 em Vermelho Carmim"
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>

          {/* Demonstrative Interest Form */}
          <div className="border border-white/12 bg-[#121216] p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              {INTENT_CONFIG[intent].heading}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Formulário demonstrativo para fins de validação da interface. Não insira dados pessoais reais, documentos ou informações sensíveis.
            </p>

            {submitted ? (
              <div className="mt-6 border border-emerald-500/30 bg-emerald-950/20 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Registro demonstrativo validado
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {INTENT_CONFIG[intent].successMessage}
                    </p>
                    <p className="mt-3 font-mono text-xs text-zinc-400">
                      Configuração selecionada: Porsche 911 Carrera GTS 2025 · {preferredColor}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setContactChannel('');
                        setNotes('');
                      }}
                      className="mt-5 inline-flex min-h-[40px] border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
                    >
                      Realizar nova simulação
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="demo-name"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
                  >
                    Nome ou identificação fictícia
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex.: Visitante Demo"
                    required
                    className="mt-2 w-full border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#d4262e] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
                  >
                    E-mail demonstrativo para validação
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    value={contactChannel}
                    onChange={(e) => setContactChannel(e.target.value)}
                    placeholder="Ex.: visitante@exemplo.com"
                    required
                    className="mt-2 w-full border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#d4262e] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-color"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
                  >
                    Acabamento de interesse
                  </label>
                  <select
                    id="demo-color"
                    value={preferredColor}
                    onChange={(e) => setPreferredColor(e.target.value)}
                    className="mt-2 w-full border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-white focus:border-[#d4262e] focus:outline-none"
                  >
                    <option value="Vermelho Carmim">Vermelho Carmim (Cor principal)</option>
                    <option value="Cinza Ardósia Neo">Cinza Ardósia Neo</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-notes"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
                  >
                    Observações sobre a configuração (opcional)
                  </label>
                  <textarea
                    id="demo-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Interesse em detalhes sobre o pacote Sport Chrono e bancos em Race-Tex."
                    className="mt-2 w-full border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#d4262e] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#ff6b72]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center bg-[#b81d24] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#d4262e]"
                >
                  {INTENT_CONFIG[intent].submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
