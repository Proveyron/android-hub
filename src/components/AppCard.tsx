import type { Category, HubApp } from '@/types';
import { ArrowUpRight, Calendar, Download, HardDrive, Monitor, Smartphone } from 'lucide-react';
import { AppIcon } from './AppIcon';
import { DownloadButton } from './DownloadButton';
import { formatBytes, formatCount, formatDate } from '@/lib/format';

const categoryColor: Record<Category, string> = {
  'Áudio': 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
  'Utilitários': 'text-accent-cyan border-accent-cyan/30 bg-accent-cyan/10',
  'Finanças': 'text-lime-400 border-lime-400/30 bg-lime-400/10',
  'Jogos': 'text-accent-violet border-accent-violet/30 bg-accent-violet/10',
  'Windows': 'text-sky-400 border-sky-400/30 bg-sky-400/10',
  'Web': 'text-fuchsia-400 border-fuchsia-400/30 bg-fuchsia-400/10',
  'Experimentais': 'text-amber-400 border-amber-400/30 bg-amber-400/10',
};

interface AppCardProps {
  app: HubApp;
  onOpen: (app: HubApp) => void;
}

export function AppCard({ app, onOpen }: AppCardProps) {
  const isWeb = app.platform === 'web' || Boolean(app.webUrl);
  const isWindows = app.platform === 'windows';
  const hasBuild = app.status === 'released' && Boolean(app.assetUrl);
  const released = hasBuild || (isWeb && app.status === 'released');
  const PlatformIcon = isWindows ? Monitor : Smartphone;
  const downloadLabel = isWindows ? 'Baixar para Windows' : 'Baixar';

  return (
    <article
      onClick={() => onOpen(app)}
      className="group flex cursor-pointer flex-col gap-4 rounded-2xl border border-white/5 bg-ink-900/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/10 hover:bg-ink-850/80 hover:shadow-glow animate-fade-in"
    >
      <div className="flex items-start gap-4">
        <AppIcon name={app.icon} src={app.iconUrl} color={app.color} size={56} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-white">{app.name}</h3>
          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-gray-500">{app.tagline}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${categoryColor[app.category]}`}
            >
              {app.category}
            </span>
            {!released && (
              <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-medium text-amber-400">
                Em desenvolvimento
              </span>
            )}
            {app.featured && released && (
              <span className="rounded-full border border-accent-violet/30 bg-accent-violet/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-violet">
                Destaque
              </span>
            )}
          </div>
        </div>
      </div>

      <p className="line-clamp-3 text-sm leading-relaxed text-gray-400">{app.description}</p>

      <dl className="grid grid-cols-2 gap-2 text-[11px] text-gray-400">
        <div className="flex items-center gap-1.5">
          <HardDrive size={12} className="text-gray-600" />
          <span>{isWeb ? 'Site externo' : hasBuild ? formatBytes(app.sizeBytes) : 'Sem build ainda'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <PlatformIcon size={12} className="text-gray-600" />
          <span className="truncate">{app.requirement}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar size={12} className="text-gray-600" />
          <span>{isWeb ? 'Sempre online' : hasBuild ? formatDate(app.updatedAt) : '-'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Download size={12} className="text-gray-600" />
          <span>
            {isWeb
              ? 'Grátis'
              : `${formatCount(app.downloads)} ${app.downloads === 1 ? 'download' : 'downloads'}`}
          </span>
        </div>
      </dl>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/5 pt-3">
        <span className="font-mono text-xs text-gray-500">
          {isWeb ? 'Navegador' : hasBuild ? `v${app.version}` : 'Só código-fonte'}
        </span>
        {isWeb ? (
          <a
            href={app.webUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-accent-blue/40 bg-accent-blue/10 px-3 py-1.5 text-xs font-semibold text-accent-blue transition hover:border-accent-blue/60 hover:bg-accent-blue/20 hover:shadow-glow"
          >
            Abrir site <ArrowUpRight size={12} />
          </a>
        ) : hasBuild ? (
          <DownloadButton url={app.assetUrl} label={downloadLabel} />
        ) : (
          <span className="text-xs text-gray-500">Em breve</span>
        )}
      </div>
    </article>
  );
}
