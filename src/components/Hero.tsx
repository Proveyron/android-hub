import { Sparkles } from 'lucide-react';
import { formatCount } from '@/lib/format';

interface HeroProps {
  totalApps: number;
  totalReleases: number;
  totalDownloads: number;
}

export function Hero({ totalApps, totalReleases, totalDownloads }: HeroProps) {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-accent-blue/10 blur-3xl" />
      <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-accent-violet/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-gray-400">
          <Sparkles size={12} className="text-accent-cyan" />
          Apps e ferramentas publicados por Proveyron
        </span>

        <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Tudo o que eu publico,
          <br />
          <span className="text-gradient">pronto para instalar.</span>
        </h1>

        <dl className="mt-6 grid max-w-lg grid-cols-3 gap-4">
          <Stat label="Apps" value={`${totalApps}`} sub="disponíveis" />
          <Stat label="Versões" value={formatCount(totalReleases)} sub="publicadas" />
          <Stat label="Downloads" value={formatCount(totalDownloads)} sub="nas releases" />
        </dl>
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
