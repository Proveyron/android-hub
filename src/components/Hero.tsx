import { AppIcon } from './AppIcon';
import { DownloadButton } from './DownloadButton';
import { ArrowRight, Download, Github, History, Sparkles } from 'lucide-react';
import type { AndroidApp } from '@/types';
import { formatBytes, formatCount, formatDate } from '@/lib/format';

interface HeroProps {
  totalApps: number;
  totalReleases: number;
  totalDownloads: number;
  latestApp: AndroidApp;
  onExplore: () => void;
  onOpen: (app: AndroidApp) => void;
}

export function Hero({
  totalApps,
  totalReleases,
  totalDownloads,
  latestApp,
  onExplore,
  onOpen,
}: HeroProps) {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-accent-blue/10 blur-3xl" />
      <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-accent-violet/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-gray-400">
              <Github size={12} className="text-accent-cyan" />
              Todos os APKs publicados em github.com/Proveyron
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Tudo o que eu publico,
              <br />
              <span className="text-gradient">pronto para instalar.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
              Apps Android feitos por Lucas Silva — espelhamento de tela, launcher de TV, controle de
              portfólio, equalizadores, analisadores, ferramentas de privacidade e jogos. Escolha a
              build mais recente ou volte para qualquer versão; todos os arquivos vêm direto do
              GitHub Releases.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={onExplore}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-cyan px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:shadow-glow-violet"
              >
                Explorar a biblioteca
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <a
                href="#latest"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-gray-200 transition hover:bg-white/[0.06]"
              >
                <History size={16} className="text-accent-violet" />
                Últimos lançamentos
              </a>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              <Stat label="Apps" value={`${totalApps}`} sub="disponíveis agora" />
              <Stat label="Versões" value={formatCount(totalReleases)} sub="de APK" />
              <Stat label="Downloads" value={formatCount(totalDownloads)} sub="no GitHub" />
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent-blue/20 via-accent-cyan/10 to-accent-violet/20 blur-2xl" />
              <div className="relative rounded-3xl border border-white/10 bg-ink-900/80 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-accent-cyan">
                    <Sparkles size={11} /> Build mais recente
                  </span>
                  <span className="font-mono text-[11px] text-gray-500">v{latestApp.version}</span>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <AppIcon
                    name={latestApp.icon}
                    src={latestApp.iconUrl}
                    color={latestApp.color}
                    size={64}
                  />
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold text-white">{latestApp.name}</h3>
                    <p className="truncate text-xs text-gray-500">{latestApp.category}</p>
                  </div>
                </div>

                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-gray-400">
                  {latestApp.tagline}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2 text-[11px] text-gray-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Download size={12} className="text-gray-600" />
                    {formatBytes(latestApp.sizeBytes)}
                  </span>
                  <span className="text-right">{formatDate(latestApp.updatedAt)}</span>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-white/5 pt-4">
                  <DownloadButton apkUrl={latestApp.apkUrl} variant="large" className="flex-1" />
                  <button
                    onClick={() => onOpen(latestApp)}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-3 text-xs font-semibold text-gray-300 transition hover:bg-white/10 hover:text-white"
                  >
                    Detalhes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
      <dt className="text-[10px] uppercase tracking-wider text-gray-500">{label}</dt>
      <dd className="mt-1 text-xl font-bold text-white">{value}</dd>
      <dd className="truncate text-[10px] text-gray-500">{sub}</dd>
    </div>
  );
}
