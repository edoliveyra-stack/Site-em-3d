export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090b] py-12 text-zinc-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold tracking-[0.14em] uppercase text-white">
            Porsche 911 Carrera GTS
          </p>
          <p className="mt-1.5 text-xs text-zinc-500">
            Showroom digital demonstrativo · Geração 992.2 · Ano-modelo 2025 · Especificações baseadas em dados técnicos oficiais (padrão WLTP).
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap gap-6 text-xs font-medium">
          <a href="#topo" className="hover:text-white transition-colors">
            Início
          </a>
          <a href="#showroom" className="hover:text-white transition-colors">
            Showroom
          </a>
          <a href="#interior" className="hover:text-white transition-colors">
            Interior
          </a>
          <a href="#ficha-tecnica" className="hover:text-white transition-colors">
            Ficha Técnica
          </a>
          <a href="#galeria" className="hover:text-white transition-colors">
            Galeria
          </a>
        </nav>
      </div>
    </footer>
  );
}
