import { Heart, LayoutGrid } from 'lucide-react';
import { formatDate } from '@/lib/format';

export function Footer({ lastSynced }: { lastSynced: string }) {
  return (
    <footer className="mt-4 border-t border-white/5 bg-ink-950/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-2.5 text-sm text-gray-500">
          <LayoutGrid size={16} className="mt-0.5 shrink-0 text-accent-cyan" />
          <p className="leading-relaxed">
            <span className="font-semibold text-gray-300">Proveyron — Hub de Apps</span> · APKs,
            instaladores para Windows e sites sempre atualizados.
            <span className="block text-[11px] text-gray-600">
              Dados sincronizados em {formatDate(lastSynced.slice(0, 10))}.
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
          <span className="inline-flex items-center gap-1.5 text-gray-600">
            Feito com <Heart size={12} className="text-accent-violet" /> React
          </span>
        </div>
      </div>
    </footer>
  );
}
