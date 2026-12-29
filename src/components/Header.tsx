import { Github, Menu, Search, Smartphone, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  query: string;
  onQuery: (q: string) => void;
  onJump: (id: string) => void;
}

const navLinks = [
  { id: 'hero', label: 'Visão geral' },
  { id: 'featured', label: 'Destaques' },
  { id: 'library', label: 'Biblioteca' },
  { id: 'latest', label: 'Novidades' },
  { id: 'install', label: 'Instalação' },
];

export function Header({ query, onQuery, onJump }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/95 backdrop-blur-xl"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <button
          onClick={() => onJump('hero')}
          className="flex shrink-0 items-center gap-2.5"
          aria-label="Início do Hub Android"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent-cyan/30 bg-accent-cyan/10">
            <Smartphone size={18} className="text-accent-cyan" />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-bold tracking-tight text-white">PROVEYRON</span>
            <span className="block text-[10px] uppercase tracking-widest text-gray-500">
              Hub Android
            </span>
          </span>
        </button>

        <div className="relative ml-auto flex-1 sm:ml-4 sm:max-w-md">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            onFocus={() => onJump('library')}
            placeholder="Buscar apps..."
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2 pl-9 pr-8 text-sm text-gray-200 placeholder:text-gray-600 transition focus:border-accent-cyan/40 focus:bg-white/[0.05]"
            aria-label="Buscar aplicativos"
          />
          {query && (
            <button
              onClick={() => onQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-gray-500 hover:text-white"
              aria-label="Limpar busca"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onJump(link.id)}
              className="rounded-lg px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <a
          href="https://github.com/Proveyron"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-gray-300 transition hover:bg-white/10 hover:text-white"
          aria-label="Proveyron no GitHub"
        >
          <Github size={16} />
          <span className="hidden text-xs font-medium xl:inline">GitHub</span>
        </a>

        <button
          onClick={() => setOpen((value) => !value)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 lg:hidden"
          aria-label="Abrir navegação"
          aria-expanded={open}
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/5 px-4 py-2 lg:hidden">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onJump(link.id);
                setOpen(false);
              }}
              className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-gray-300 hover:bg-white/5"
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
