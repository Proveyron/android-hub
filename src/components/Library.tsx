import type { HubApp } from '@/types';
import { AppCard } from './AppCard';
import { SectionHeading } from './SectionHeading';
import { ArrowDownUp, SearchX, SlidersHorizontal, Star } from 'lucide-react';
import { useState } from 'react';

type SortKey = 'newest' | 'name' | 'size' | 'downloads';

type CategoryFilter = 'Todos os apps' | HubApp['category'];

interface LibraryProps {
  apps: HubApp[];
  query: string;
  category: CategoryFilter;
  onCategory: (category: CategoryFilter) => void;
  onOpen: (app: HubApp) => void;
  onReset: () => void;
}

const sortLabels: Record<SortKey, string> = {
  newest: 'Mais recentes',
  name: 'A–Z',
  size: 'Tamanho',
  downloads: 'Downloads',
};

export function Library({ apps, query, category, onCategory, onOpen, onReset }: LibraryProps) {
  const [sort, setSort] = useState<SortKey>('newest');
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  const needle = query.trim().toLowerCase();
  const categoryOptions: CategoryFilter[] = [
    'Todos os apps',
    ...Array.from(new Set(apps.map((app) => app.category))),
  ];

  const filtered = apps.filter((app) => {
    if (category !== 'Todos os apps' && app.category !== category) return false;
    if (onlyFeatured && !app.featured) return false;
    if (!needle) return true;
    return [
      app.name,
      app.packageName,
      app.tagline,
      app.description,
      app.category,
      app.requirement,
      ...app.features,
    ]
      .join(' ')
      .toLowerCase()
      .includes(needle);
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case 'name':
        return a.name.localeCompare(b.name, 'pt-BR');
      case 'size':
        return b.sizeBytes - a.sizeBytes;
      case 'downloads':
        return b.downloads - a.downloads;
      default:
        return b.updatedAt.localeCompare(a.updatedAt);
    }
  });

  const countByCategory = (option: CategoryFilter) =>
    option === 'Todos os apps'
      ? apps.length
      : apps.filter((app) => app.category === option).length;

  return (
    <section id="library" className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <SectionHeading
        title="Biblioteca de apps"
        subtitle={`${filtered.length} de ${apps.length} apps · todas as versões a um clique`}
        icon={<SlidersHorizontal size={14} className="text-accent-blue" />}
      />

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {categoryOptions.map((option) => {
          const active = option === category;
          return (
            <button
              key={option}
              onClick={() => onCategory(option)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                active
                  ? 'border-accent-cyan/40 bg-accent-cyan/10 text-accent-cyan shadow-glow'
                  : 'border-white/10 bg-white/[0.02] text-gray-400 hover:bg-white/5 hover:text-gray-200'
              }`}
            >
              {option}
              <span
                className={`rounded-full px-1.5 text-[10px] ${
                  active ? 'bg-accent-cyan/20 text-accent-cyan' : 'bg-white/5 text-gray-500'
                }`}
              >
                {countByCategory(option)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setOnlyFeatured((value) => !value)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
            onlyFeatured
              ? 'border-accent-violet/40 bg-accent-violet/10 text-accent-violet'
              : 'border-white/10 bg-white/[0.02] text-gray-400 hover:text-gray-200'
          }`}
        >
          <Star size={12} /> Só destaques
        </button>

        {needle && (
          <span className="text-xs text-gray-500">
            Buscando por <span className="text-gray-300">"{query}"</span>
          </span>
        )}

        <div className="ml-auto inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] p-1">
          <ArrowDownUp size={12} className="ml-1.5 text-gray-500" />
          {(Object.keys(sortLabels) as SortKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setSort(key)}
              className={`rounded-md px-2.5 py-1 text-xs transition ${
                sort === key ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {sortLabels[key]}
            </button>
          ))}
        </div>
      </div>

      {sorted.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((app) => (
            <AppCard key={app.id} app={app} onOpen={onOpen} />
          ))}
        </div>
      ) : (
        <EmptyState
          query={query}
          category={category}
          onReset={() => {
            onReset();
            setOnlyFeatured(false);
          }}
        />
      )}
    </section>
  );
}

function EmptyState({
  query,
  category,
  onReset,
}: {
  query: string;
  category: CategoryFilter;
  onReset: () => void;
}) {
  return (
    <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
        <SearchX size={24} className="text-gray-500" />
      </span>
      <h3 className="mt-4 text-base font-semibold text-white">Nenhum app encontrado</h3>
      <p className="mt-1 max-w-sm text-sm text-gray-500">
        {query
          ? `Nada corresponde a "${query}".`
          : `Nada na categoria "${category}" ainda.`}{' '}
        Tente uma busca mais ampla.
      </p>
      <button
        onClick={onReset}
        className="mt-5 rounded-lg border border-accent-cyan/40 bg-accent-cyan/10 px-4 py-2 text-xs font-semibold text-accent-cyan transition hover:bg-accent-cyan/20"
      >
        Limpar filtros
      </button>
    </div>
  );
}
