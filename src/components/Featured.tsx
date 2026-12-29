import type { AndroidApp } from '@/types';
import { AppIcon } from './AppIcon';
import { DownloadButton } from './DownloadButton';
import { SectionHeading } from './SectionHeading';
import { formatBytes, formatCount } from '@/lib/format';
import { ArrowUpRight, Check, Download, Star, StarOff } from 'lucide-react';

interface FeaturedProps {
  apps: AndroidApp[];
  onOpen: (app: AndroidApp) => void;
}

export function Featured({ apps, onOpen }: FeaturedProps) {
  if (apps.length === 0) return null;
  const [primary, ...rest] = apps;
  const secondary = rest.slice(0, 3);

  return (
    <section id="featured" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Apps em destaque"
        subtitle="Os que eu recomendaria primeiro"
        icon={<Star size={14} className="text-accent-cyan" />}
      />

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-ink-900/60 p-6 lg:col-span-3 lg:p-8">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background: `radial-gradient(70% 80% at 90% -10%, ${primary.color}33, transparent 60%)`,
            }}
          />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-cyan">
              <Star size={10} /> App em destaque
            </span>

            <div className="mt-6 flex items-center gap-4">
              <AppIcon
                name={primary.icon}
                src={primary.iconUrl}
                color={primary.color}
                size={76}
              />
              <div className="min-w-0">
                <h3 className="truncate text-2xl font-bold text-white">{primary.name}</h3>
                <p className="mt-1 text-sm text-gray-400">{primary.tagline}</p>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-400">
              {primary.description}
            </p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {primary.features.slice(0, 4).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-relaxed text-gray-400"
                >
                  <Check size={13} className="mt-0.5 shrink-0 text-accent-cyan" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">
            <div className="text-xs text-gray-500">
              <span className="font-mono text-gray-300">v{primary.version}</span>
              <span className="mx-2">·</span>
              {formatBytes(primary.sizeBytes)}
              <span className="mx-2">·</span>
              {formatCount(primary.downloads)} {primary.downloads === 1 ? 'download' : 'downloads'}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpen(primary)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-300 transition hover:bg-white/10 hover:text-white"
              >
                Ver detalhes
              </button>
              <DownloadButton apkUrl={primary.apkUrl} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-2">
          {secondary.map((app) => (
            <button
              key={app.id}
              onClick={() => onOpen(app)}
              className="group relative flex flex-1 items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-ink-900/60 p-5 text-left transition-all hover:border-white/20 hover:bg-ink-850/80"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background: `radial-gradient(70% 90% at 100% 0%, ${app.color}22, transparent 60%)`,
                }}
              />
              <AppIcon name={app.icon} src={app.iconUrl} color={app.color} size={52} />
              <div className="relative min-w-0 flex-1">
                <h4 className="truncate text-sm font-semibold text-white">{app.name}</h4>
                <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-gray-500">
                  {app.tagline}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-gray-600">
                  <Download size={10} /> v{app.version} · {formatBytes(app.sizeBytes)}
                </span>
              </div>
              <ArrowUpRight
                size={16}
                className="relative shrink-0 text-gray-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-cyan"
              />
            </button>
          ))}

          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.015] p-4 text-xs leading-relaxed text-gray-500">
            <span className="inline-flex items-center gap-1.5 font-semibold text-gray-400">
              <StarOff size={13} /> Sem loja no meio
            </span>
            <p className="mt-1.5">
              As builds ficam anexadas ao GitHub Releases por mim. Versões antigas continuam
              disponíveis, então voltar atrás nunca significa caçar um espelho.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
