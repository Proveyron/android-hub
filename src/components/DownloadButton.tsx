import { Download, Loader2 } from 'lucide-react';
import { useDownload } from './useDownload';

interface DownloadButtonProps {
  url?: string;
  /** Texto do botão: "Baixar", "Baixar APK" ou "Baixar para Windows". */
  label?: string;
  variant?: 'compact' | 'large';
  className?: string;
}

export function DownloadButton({
  url,
  label = 'Baixar',
  variant = 'compact',
  className = '',
}: DownloadButtonProps) {
  const { busy, trigger } = useDownload(url);
  if (!url) return null;

  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all disabled:cursor-wait';
  const sizes =
    variant === 'large' ? 'px-5 py-3 text-sm shadow-glow' : 'px-3 py-1.5 text-xs';
  const tone = busy
    ? 'border border-accent-cyan/40 bg-accent-cyan/10 text-accent-cyan'
    : 'border border-accent-blue/40 bg-accent-blue/10 text-accent-blue hover:border-accent-blue/60 hover:bg-accent-blue/20 hover:shadow-glow';

  return (
    <button
      type="button"
      disabled={busy}
      onClick={(event) => {
        event.stopPropagation();
        trigger();
      }}
      className={`${base} ${sizes} ${tone} ${className}`}
      aria-label={busy ? 'Iniciando download' : label}
    >
      {busy ? (
        <Loader2 size={variant === 'large' ? 16 : 13} className="animate-spin" />
      ) : (
        <Download size={variant === 'large' ? 16 : 13} />
      )}
      {busy ? 'Iniciando…' : label}
    </button>
  );
}
