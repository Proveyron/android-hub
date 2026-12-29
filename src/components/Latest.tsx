import type { AndroidApp } from '@/types';
import { AppIcon } from './AppIcon';
import { SectionHeading } from './SectionHeading';
import { formatBytes, formatCount, formatDate } from '@/lib/format';
import { ArrowRight, Clock } from 'lucide-react';

interface LatestProps {
  apps: AndroidApp[];
  onOpen: (app: AndroidApp) => void;
}

export function Latest({ apps, onOpen }: LatestProps) {
  const released = apps
    .filter((app) => app.status === 'released')
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 6);

  if (released.length === 0) return null;

  return (
    <section id="latest" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Últimos lançamentos"
        subtitle="Todos os apps estão no GitHub Releases — veja o que mudou mais recentemente"
        icon={<Clock size={14} className="text-accent-violet" />}
        right={
          <a
            href="https://github.com/Proveyron?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 transition hover:text-accent-cyan"
          >
            Todos os repositórios ↗
          </a>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {released.map((app) => (
          <button
            key={app.id}
            onClick={() => onOpen(app)}
            className="group flex items-center gap-3 rounded-xl border border-white/5 bg-ink-900/50 p-4 text-left transition hover:border-white/10 hover:bg-ink-850/70"
          >
            <AppIcon name={app.icon} src={app.iconUrl} color={app.color} size={44} />
            <div className="min-w-0 flex-1">
              <h4 className="truncate text-sm font-semibold text-white">{app.name}</h4>
              <p className="truncate text-xs text-gray-500">
                v{app.version} · {formatBytes(app.sizeBytes)} · {formatCount(app.downloads)}{' '}
                {app.downloads === 1 ? 'download' : 'downloads'}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-[10px] uppercase tracking-wider text-gray-600">Atualizado</div>
              <div className="font-mono text-[11px] text-gray-300">{formatDate(app.updatedAt)}</div>
            </div>
            <ArrowRight
              size={15}
              className="shrink-0 text-gray-600 transition group-hover:translate-x-0.5 group-hover:text-accent-cyan"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
