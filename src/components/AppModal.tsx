import { useEffect, useState } from 'react';
import type { HubApp } from '@/types';
import { AppIcon } from './AppIcon';
import { DownloadButton } from './DownloadButton';
import { formatBytes, formatCount, formatDate } from '@/lib/format';
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  Cpu,
  Download,
  HardDrive,
  History,
  Info,
  Monitor,
  Package,
  Smartphone,
  Tag,
  X,
} from 'lucide-react';

interface AppModalProps {
  app: HubApp | null;
  closing?: boolean;
  onClose: () => void;
}

export function AppModal({ app, closing = false, onClose }: AppModalProps) {
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!app) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [app, onClose]);

  if (!app) return null;

  const isWeb = app.platform === 'web' || Boolean(app.webUrl);
  const isWindows = app.platform === 'windows';
  const hasBuild = app.status === 'released' && app.versions.length > 0;
  const latest = app.versions[0];
  const visibleVersions = showAll ? app.versions : app.versions.slice(0, 5);
  const webHost = isWeb ? app.webUrl!.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  const downloadLabel = isWindows ? 'Baixar para Windows' : 'Baixar APK';
  const downloadsLabel = isWindows ? 'Downloads do instalador' : 'Downloads do APK';

  const copyPackage = async () => {
    if (!app.packageName) return;
    try {
      await navigator.clipboard.writeText(app.packageName);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6 ${
        closing ? 'animate-overlay-out pointer-events-none' : 'animate-overlay-in'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-modal-title"
    >
      <div
        className={`relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-ink-900/95 shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl ${
          closing ? 'animate-scale-out' : 'animate-scale-in'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Cabeçalho */}
        <div className="relative shrink-0 overflow-hidden border-b border-white/5 p-6 sm:p-7">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background: `radial-gradient(80% 140% at 12% 0%, ${app.color}33, transparent 62%)`,
            }}
          />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 rounded-lg border border-white/10 bg-white/5 p-1.5 text-gray-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Fechar detalhes"
          >
            <X size={16} />
          </button>

          <div className="relative flex items-start gap-4 pr-8">
            <AppIcon name={app.icon} src={app.iconUrl} color={app.color} size={72} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 id="app-modal-title" className="text-xl font-bold text-white sm:text-2xl">
                  {app.name}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-2 py-0.5 text-[10px] font-medium text-accent-cyan">
                  <Tag size={9} /> {app.category}
                </span>
                {isWeb ? (
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-gray-300">
                    Web
                  </span>
                ) : hasBuild ? (
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-gray-300">
                    v{latest.version}
                  </span>
                ) : (
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-medium text-amber-400">
                    Em desenvolvimento
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-gray-400">por {app.developer}</p>
              <p className="mt-2 text-sm text-gray-300">{app.tagline}</p>
            </div>
          </div>
        </div>

        {/* Corpo */}
        <div className="grid flex-1 overflow-y-auto md:grid-cols-[minmax(0,1fr)_250px]">
          <div className="min-w-0 p-6 sm:p-7">
            <Section title="Sobre">
              <p className="text-sm leading-relaxed text-gray-300">{app.description}</p>
            </Section>

            <Section title="O que faz">
              <ul className="grid gap-2 sm:grid-cols-2">
                {app.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs leading-relaxed text-gray-300"
                  >
                    <Check size={13} className="mt-0.5 shrink-0 text-accent-cyan" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Section>

            {app.screenshots.length > 0 && (
              <Section title="Capturas de tela">
                <div className="relative">
                  <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2 pr-6">
                    {app.screenshots.map((shot) => (
                      <a
                        key={shot.src}
                        href={shot.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group shrink-0 overflow-hidden rounded-xl border border-white/10 bg-ink-950"
                        title={shot.alt}
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="h-52 w-auto object-cover transition group-hover:opacity-90 sm:h-64"
                        />
                      </a>
                    ))}
                  </div>
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-ink-900 to-transparent" />
                </div>
                <p className="mt-1 text-[10px] text-gray-600">
                  Arte do app — clique para abrir em tamanho real
                </p>
              </Section>
            )}

            {hasBuild && (
              <Section title="Histórico de versões">
                <p className="mb-2 text-[10px] text-gray-600">
                  As notas são copiadas das releases exatamente como publicadas.
                </p>
                <div className="space-y-2">
                  {visibleVersions.map((version) => (
                    <div
                      key={`${version.repo}-${version.tag}`}
                      className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm text-white">v{version.version}</span>
                          {version === latest && (
                            <span className="rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-accent-cyan">
                              Mais recente
                            </span>
                          )}
                          <span className="text-[11px] text-gray-500">
                            {formatDate(version.date)}
                          </span>
                        </div>
                        <p className="mt-1.5 line-clamp-3 whitespace-pre-line text-xs leading-relaxed text-gray-400">
                          {version.notes}
                        </p>
                        <p className="mt-1.5 truncate font-mono text-[10px] text-gray-600">
                          {version.assetName} · {formatBytes(version.sizeBytes)} ·{' '}
                          {formatCount(version.downloads)}{' '}
                          {version.downloads === 1 ? 'download' : 'downloads'}
                        </p>
                      </div>
                      <a
                        href={version.assetUrl}
                        download={version.assetName}
                        className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-2 text-gray-300 transition hover:border-accent-blue/40 hover:bg-accent-blue/10 hover:text-accent-blue"
                        aria-label={`Baixar ${app.name} ${version.version}`}
                        title={`Baixar ${version.assetName}`}
                      >
                        <Download size={14} />
                      </a>
                    </div>
                  ))}
                </div>

                {app.versions.length > 5 && (
                  <button
                    onClick={() => setShowAll((value) => !value)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-gray-400 transition hover:bg-white/5 hover:text-white"
                  >
                    <ChevronDown
                      size={13}
                      className={`transition-transform ${showAll ? 'rotate-180' : ''}`}
                    />
                    {showAll
                      ? 'Mostrar menos versões'
                      : `Mostrar todas as ${app.versions.length} versões`}
                  </button>
                )}
              </Section>
            )}

            {isWeb ? (
              <div className="mt-6 flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.015] p-3 text-[11px] leading-relaxed text-gray-500">
                <Info size={14} className="mt-0.5 shrink-0 text-accent-cyan" />
                <p>Este projeto é um site: abre direto no navegador, sem instalar nada.</p>
              </div>
            ) : isWindows ? (
              <div className="mt-6 flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.015] p-3 text-[11px] leading-relaxed text-gray-500">
                <Info size={14} className="mt-0.5 shrink-0 text-accent-cyan" />
                <p>
                  Baixe o instalador para Windows e execute o arquivo. Se o download for um{' '}
                  <span className="font-mono text-gray-400">.zip</span>, extraia e rode o{' '}
                  <span className="font-mono text-gray-400">.exe</span>; em instaladores{' '}
                  <span className="font-mono text-gray-400">.msi</span> o próprio Windows abre o
                  assistente. O SmartScreen pode pedir confirmação por não haver assinatura de
                  código.
                </p>
              </div>
            ) : (
              <div className="mt-6 flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.015] p-3 text-[11px] leading-relaxed text-gray-500">
                <Info size={14} className="mt-0.5 shrink-0 text-accent-cyan" />
                <p>
                  O Android vai pedir para permitir instalações pelo navegador na primeira vez. Os
                  arquivos são baixados direto das releases; builds mais novas podem ser instaladas
                  por cima das antigas.
                </p>
              </div>
            )}
          </div>

          {/* Lateral */}
          <aside className="border-t border-white/5 p-6 sm:p-7 md:border-l md:border-t-0">
            <dl className="space-y-3 text-xs">
              {isWeb ? (
                <>
                  <Meta icon={<Info size={11} />} label="Endereço" value={webHost} mono />
                  <Meta icon={<Smartphone size={11} />} label="Requer" value={app.requirement} />
                  <Meta icon={<Tag size={11} />} label="Categoria" value={app.category} />
                  <Meta icon={<Calendar size={11} />} label="Acesso" value="Grátis, sem instalação" />
                </>
              ) : (
                <>
                  {app.packageName && (
                    <Meta icon={<Package size={11} />} label="Pacote" value={app.packageName} mono />
                  )}
                  <Meta
                    icon={<HardDrive size={11} />}
                    label="Tamanho mais recente"
                    value={hasBuild ? formatBytes(app.sizeBytes) : 'Sem build'}
                  />
                  <Meta
                    icon={isWindows ? <Monitor size={11} /> : <Smartphone size={11} />}
                    label="Requer"
                    value={app.requirement}
                  />
                  <Meta
                    icon={<Cpu size={11} />}
                    label="Arquitetura"
                    value={app.architectures.join(', ')}
                  />
                  <Meta
                    icon={<Calendar size={11} />}
                    label="Primeiro lançamento"
                    value={hasBuild ? formatDate(app.releasedAt) : 'Ainda não'}
                  />
                  <Meta
                    icon={<Download size={11} />}
                    label={downloadsLabel}
                    value={formatCount(app.downloads)}
                  />
                  <Meta
                    icon={<History size={11} />}
                    label="Versões"
                    value={hasBuild ? `${app.versions.length} publicadas` : '-'}
                  />
                </>
              )}
            </dl>

            {!isWeb && app.packageName && (
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={copyPackage}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-1.5 text-[11px] text-gray-400 transition hover:bg-white/5 hover:text-white"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  {copied ? 'Copiado' : 'Copiar pacote'}
                </button>
              </div>
            )}
          </aside>
        </div>

        {/* Rodapé */}
        <div
          className="shrink-0 border-t border-white/10 bg-ink-950/80 px-6 py-4 backdrop-blur"
          style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 text-xs text-gray-500">
              {isWeb ? (
                <span>Site externo · abre no navegador</span>
              ) : hasBuild ? (
                <>
                  <span className="font-mono text-gray-300">{latest.assetName}</span>
                  <span className="mx-2">·</span>
                  {formatBytes(latest.sizeBytes)}
                  <span className="mx-2">·</span>
                  {formatDate(latest.date)}
                </>
              ) : (
                <span>Ainda sem build pública.</span>
              )}
            </div>
            {isWeb ? (
              <a
                href={app.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-blue to-accent-cyan px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:shadow-glow-violet"
              >
                Abrir site <ArrowUpRight size={16} />
              </a>
            ) : hasBuild ? (
              <DownloadButton url={latest.assetUrl} label={downloadLabel} variant="large" />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function Meta({
  icon,
  label,
  value,
  mono = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-gray-500">
        {icon} {label}
      </dt>
      <dd
        className={`mt-0.5 break-words text-[11px] text-gray-200 ${mono ? 'font-mono' : ''}`}
      >
        {value}
      </dd>
    </div>
  );
}

function Section({
  title,
  right,
  children,
}: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6 first:mt-0">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
          {title}
        </h3>
        {right}
      </div>
      {children}
    </section>
  );
}
