import { useEffect, useState } from 'react';
import type { AndroidApp } from '@/types';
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
  GitBranch,
  Github,
  HardDrive,
  History,
  Info,
  Package,
  Smartphone,
  Tag,
  X,
} from 'lucide-react';

interface AppModalProps {
  app: AndroidApp | null;
  onClose: () => void;
}

export function AppModal({ app, onClose }: AppModalProps) {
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

  const released = app.status === 'released' && app.versions.length > 0;
  const latest = app.versions[0];
  const visibleVersions = showAll ? app.versions : app.versions.slice(0, 5);

  const copyPackage = async () => {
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-modal-title"
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-ink-900/95 shadow-2xl animate-scale-in sm:max-h-[92vh] sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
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
            aria-label="Close details"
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
                {released ? (
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-gray-300">
                    v{latest.version}
                  </span>
                ) : (
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-medium text-amber-400">
                    In development
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-gray-400">by {app.developer}</p>
              <p className="mt-2 text-sm text-gray-300">{app.tagline}</p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="grid flex-1 overflow-y-auto md:grid-cols-[minmax(0,1fr)_250px]">
          <div className="min-w-0 p-6 sm:p-7">
            <Section title="About">
              <p className="text-sm leading-relaxed text-gray-300">{app.description}</p>
            </Section>

            <Section title="What it does">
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
              <Section title="Screenshots">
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
                  Store artwork from the app repository · click to open full size
                </p>
              </Section>
            )}

            <Section
              title="Version history"
              right={
                released ? (
                  <a
                    href={app.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-gray-500 transition hover:text-accent-cyan"
                  >
                    All releases <ArrowUpRight size={11} />
                  </a>
                ) : undefined
              }
            >
              {released ? (
                <>
                  <p className="mb-2 text-[10px] text-gray-600">
                    Notes are copied from GitHub exactly as published.
                  </p>
                  <div className="space-y-2">
                    {visibleVersions.map((version) => (
                      <div
                        key={version.tag}
                        className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-sm text-white">v{version.version}</span>
                            {version === latest && (
                              <span className="rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-accent-cyan">
                                Latest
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
                            {version.apkName} · {formatBytes(version.sizeBytes)} ·{' '}
                            {formatCount(version.downloads)}{' '}
                            {version.downloads === 1 ? 'download' : 'downloads'}
                          </p>
                        </div>
                        <a
                          href={version.apkUrl}
                          download={version.apkName}
                          className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-2 text-gray-300 transition hover:border-accent-blue/40 hover:bg-accent-blue/10 hover:text-accent-blue"
                          aria-label={`Download ${app.name} ${version.version}`}
                          title={`Download ${version.apkName}`}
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
                        ? 'Show fewer versions'
                        : `Show all ${app.versions.length} versions`}
                    </button>
                  )}
                </>
              ) : (
                <div className="rounded-lg border border-white/5 bg-white/[0.02] p-4 text-sm text-gray-400">
                  No public APK yet. The source is on GitHub while the build matures.
                </div>
              )}
            </Section>

            <div className="mt-6 flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.015] p-3 text-[11px] leading-relaxed text-gray-500">
              <Info size={14} className="mt-0.5 shrink-0 text-accent-cyan" />
              <p>
                Android will ask you to allow installs from your browser the first time. Files are
                served by GitHub Releases; newer builds can be installed over older ones.
              </p>
            </div>
          </div>

          {/* Aside */}
          <aside className="border-t border-white/5 p-6 sm:p-7 md:border-l md:border-t-0">
            <dl className="space-y-3 text-xs">
              <Meta icon={<Package size={11} />} label="Package" value={app.packageName} mono />
              <Meta
                icon={<HardDrive size={11} />}
                label="Latest size"
                value={released ? formatBytes(app.sizeBytes) : 'No build'}
              />
              <Meta icon={<Smartphone size={11} />} label="Requires" value={app.minAndroid} />
              <Meta
                icon={<Cpu size={11} />}
                label="Architecture"
                value={app.architectures.join(', ')}
              />
              <Meta
                icon={<Calendar size={11} />}
                label="First release"
                value={released ? formatDate(app.releasedAt) : 'Not yet'}
              />
              <Meta
                icon={<Download size={11} />}
                label="APK downloads"
                value={formatCount(app.downloads)}
              />
              <Meta
                icon={<History size={11} />}
                label="Versions"
                value={released ? `${app.versions.length} published` : '—'}
              />
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={copyPackage}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-1.5 text-[11px] text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                {copied ? 'Copied' : 'Copy package'}
              </button>
            </div>

            <div className="mt-5 space-y-2 border-t border-white/5 pt-4">
              <a
                href={app.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 text-[11px] text-gray-400 transition hover:text-accent-cyan"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Github size={12} /> Releases on GitHub
                </span>
                <ArrowUpRight size={11} />
              </a>
              {app.sourceUrl && (
                <a
                  href={app.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 text-[11px] text-gray-400 transition hover:text-accent-cyan"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <GitBranch size={12} /> Source code
                  </span>
                  <ArrowUpRight size={11} />
                </a>
              )}
            </div>
          </aside>
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-white/10 bg-ink-950/80 px-6 py-4 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 text-xs text-gray-500">
              {released ? (
                <>
                  <span className="font-mono text-gray-300">{latest.apkName}</span>
                  <span className="mx-2">·</span>
                  {formatBytes(latest.sizeBytes)}
                  <span className="mx-2">·</span>
                  {formatDate(latest.date)}
                </>
              ) : (
                <span>No public build yet.</span>
              )}
            </div>
            {released ? (
              <div className="flex items-center gap-2">
                <a
                  href={app.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
                >
                  <Github size={13} /> Releases
                </a>
                <DownloadButton apkUrl={latest.apkUrl} variant="large" />
              </div>
            ) : (
              app.sourceUrl && (
                <a
                  href={app.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
                >
                  <GitBranch size={13} /> View source
                </a>
              )
            )}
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
