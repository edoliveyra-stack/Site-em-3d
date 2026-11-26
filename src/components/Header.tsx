import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#design', label: 'Design' },
  { href: '#showroom', label: 'Showroom' },
  { href: '#interior', label: 'Interior' },
  { href: '#engenharia', label: 'Engenharia' },
  { href: '#ficha-tecnica', label: 'Ficha Técnica' },
  { href: '#galeria', label: 'Galeria' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#topo"
          className="font-display text-xl font-bold tracking-[0.14em] uppercase text-white whitespace-nowrap shrink-0"
        >
          Porsche 911
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-white whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#d4262e] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#conversao"
            className="hidden sm:inline-flex items-center justify-center bg-[#b81d24] px-5 py-2.5 text-xs font-semibold tracking-wide uppercase text-white transition-colors hover:bg-[#d4262e] whitespace-nowrap shrink-0"
          >
            Solicitar Proposta
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-zinc-200 transition-colors hover:border-white/35 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menu móvel"
          className="border-t border-white/10 bg-[#09090b] px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm font-medium text-zinc-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#conversao"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center bg-[#b81d24] px-5 py-2.5 text-xs font-semibold tracking-wide uppercase text-white"
            >
              Solicitar Proposta
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
