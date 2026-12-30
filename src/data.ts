import releases from '@/releases.json';
import { appConfigs, type AppConfig } from '@/apps.config';
import type { AndroidApp, AppVersion, Category } from '@/types';

interface RawAsset {
  name: string;
  size: number;
  downloads: number;
  contentType: string;
  url: string;
}

interface RawRelease {
  tag: string;
  name: string;
  published: string;
  prerelease: boolean;
  body: string;
  assets: RawAsset[];
}

interface ReleasesFile {
  generatedAt?: string;
  repos?: ReleaseRegistry;
}

export type ReleaseRegistry = Record<string, RawRelease[]>;

export interface HubData {
  apps: AndroidApp[];
  categories: CategoryFilter[];
  hubStats: {
    apps: number;
    inDevelopment: number;
    versions: number;
    downloads: number;
  };
  lastSynced: string;
}

export type CategoryFilter = 'Todos os apps' | Category;

/** Extrai "2.2.30" de "Universal-EQ-2.2.30.apk". */
function versionFromAsset(assetName: string): string | undefined {
  return assetName.match(/(\d+\.\d+(?:\.\d+)?)/)?.[1];
}

/**
 * Reúne todas as versões que trazem um APK para o app. Os "repositórios" aqui são apenas
 * agrupamentos do registry local (public/releases.json, servido pela Vercel); os links de
 * download apontam para /downloads/ no próprio hub.
 */
function collectVersions(config: AppConfig, registry: ReleaseRegistry): AppVersion[] {
  if (config.releasesRepos.length === 0) return [];

  const pattern = new RegExp(config.apkPattern);
  const versions = new Map<string, { published: string; value: AppVersion }>();

  for (const repo of config.releasesRepos) {
    for (const release of registry[repo] ?? []) {
      if (!config.tagPrefixes.some((prefix) => release.tag.startsWith(prefix))) continue;

      const asset = release.assets.find((candidate) => pattern.test(candidate.name));
      if (!asset) continue;

      const version = versionFromAsset(asset.name);
      if (!version || versions.has(version)) continue;

      versions.set(version, {
        published: release.published,
        value: {
          version,
          tag: release.tag,
          date: (release.published || '').slice(0, 10),
          notes: release.body || 'Sem notas de lançamento.',
          sizeBytes: asset.size,
          apkName: asset.name,
          apkUrl: asset.url,
          repo,
          downloads: asset.downloads,
        },
      });
    }
  }

  return [...versions.values()]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map((entry) => entry.value);
}

function toApp(config: AppConfig, registry: ReleaseRegistry): AndroidApp {
  const versions = collectVersions(config, registry);
  const latest = versions[0];
  const oldest = versions[versions.length - 1];
  const isWeb = Boolean(config.webUrl);
  const active = isWeb || versions.length > 0;

  return {
    ...config,
    status: active ? config.status : 'in-development',
    releasesUrl: '/releases.json',
    sourceUrl: undefined,
    versions,
    version: latest?.version ?? '',
    sizeBytes: latest?.sizeBytes ?? 0,
    updatedAt: latest?.date ?? '',
    releasedAt: oldest?.date ?? '',
    downloads: versions.reduce((total, version) => total + version.downloads, 0),
    apkUrl: latest?.apkUrl,
    apkName: latest?.apkName,
    developer: 'Proveyron',
  };
}

export function buildHubData(registry: ReleaseRegistry, generatedAt: string): HubData {
  const apps = appConfigs.map((config) => toApp(config, registry));
  return {
    apps,
    categories: ['Todos os apps', ...Array.from(new Set(apps.map((app) => app.category)))],
    hubStats: {
      apps: apps.filter((app) => app.status === 'released').length,
      inDevelopment: apps.filter((app) => app.status !== 'released').length,
      versions: apps.reduce((total, app) => total + app.versions.length, 0),
      downloads: apps.reduce((total, app) => total + app.downloads, 0),
    },
    lastSynced: generatedAt,
  };
}

/** Snapshot embutido no bundle: usado na primeira pintura e como fallback offline. */
export const fallbackHubData: HubData = buildHubData(
  releases.repos as ReleaseRegistry,
  releases.generatedAt,
);

/**
 * Carrega o registry servido pela própria Vercel (/releases.json) a cada carregamento da
 * página. Nenhum recurso ou APK depende do GitHub enquanto a conta estiver indisponível.
 */
export async function fetchLiveHubData(signal?: AbortSignal): Promise<HubData> {
  const res = await fetch(`/releases.json?t=${Date.now()}`, {
    signal,
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Hub releases HTTP ${res.status}`);
  const data = (await res.json()) as ReleasesFile;
  if (!data || typeof data !== 'object' || !data.repos || typeof data.repos !== 'object') {
    throw new Error('Resposta inválida de /releases.json');
  }
  return buildHubData(data.repos, data.generatedAt || new Date().toISOString());
}
