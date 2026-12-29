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

interface GitHubRelease {
  tag_name?: string;
  name?: string;
  published_at?: string | null;
  created_at?: string;
  prerelease?: boolean;
  draft?: boolean;
  body?: string | null;
  assets?: Array<{
    name?: string;
    size?: number;
    download_count?: number;
    content_type?: string;
    browser_download_url?: string;
  }>;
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

export const OWNER = 'Proveyron';
export const RELEASE_REPOS = Array.from(
  new Set(appConfigs.flatMap((config) => config.releasesRepos)),
);

/** Extrai "2.2.30" de "Universal-EQ-2.2.30.apk". */
function versionFromAsset(assetName: string): string | undefined {
  return assetName.match(/(\d+\.\d+(?:\.\d+)?)/)?.[1];
}

/**
 * Reúne todas as releases que trazem um APK para o app. Os repositórios são lidos na
 * ordem declarada na configuração, então o repositório canônico de OTA vence quando
 * a mesma build foi publicada duas vezes durante uma migração.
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
    releasesUrl: config.releasesRepos[0]
      ? `https://github.com/${OWNER}/${config.releasesRepos[0]}/releases`
      : `https://github.com/${OWNER}`,
    sourceUrl: config.sourceRepo ? `https://github.com/${OWNER}/${config.sourceRepo}` : undefined,
    versions,
    version: latest?.version ?? '',
    sizeBytes: latest?.sizeBytes ?? 0,
    updatedAt: latest?.date ?? '',
    releasedAt: oldest?.date ?? '',
    downloads: versions.reduce((total, version) => total + version.downloads, 0),
    apkUrl: latest?.apkUrl,
    apkName: latest?.apkName,
    developer: OWNER,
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

function mapRelease(release: GitHubRelease): RawRelease {
  return {
    tag: release.tag_name ?? '',
    name: release.name ?? '',
    published: release.published_at || release.created_at || '',
    prerelease: Boolean(release.prerelease),
    body: (release.body ?? '').trim(),
    assets: (release.assets ?? []).map((asset) => ({
      name: asset.name ?? '',
      size: asset.size ?? 0,
      downloads: asset.download_count ?? 0,
      contentType: asset.content_type ?? '',
      url: asset.browser_download_url ?? '',
    })),
  };
}

async function fetchRepoReleases(repo: string, signal?: AbortSignal): Promise<RawRelease[]> {
  const out: RawRelease[] = [];
  for (let page = 1; page <= 5; page += 1) {
    const url = `https://api.github.com/repos/${OWNER}/${repo}/releases?per_page=100&page=${page}`;
    const res = await fetch(url, {
      signal,
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status} for ${repo}`);
    const batch = (await res.json()) as GitHubRelease[];
    if (!Array.isArray(batch)) throw new Error(`Resposta inválida do GitHub para ${repo}`);
    out.push(...batch.map(mapRelease));
    if (batch.length < 100) break;
  }
  return out;
}

/**
 * Busca as releases ao vivo no GitHub a cada carregamento da página. Assim um APK novo
 * aparece no hub sem precisar de commit nem de novo deploy.
 */
export async function fetchLiveHubData(signal?: AbortSignal): Promise<HubData> {
  const entries = await Promise.all(
    RELEASE_REPOS.map(async (repo) => {
      try {
        return [repo, await fetchRepoReleases(repo, signal)] as const;
      } catch (error) {
        if (signal?.aborted) throw error;
        // Um repositório privado/indisponível (ex.: universal-eq antigo) não pode derrubar os
        // outros: segue com os que responderam.
        return [repo, [] as RawRelease[]] as const;
      }
    }),
  );
  if (entries.every(([, releases]) => releases.length === 0)) {
    throw new Error('Nenhum repositório respondeu');
  }
  const registry: ReleaseRegistry = Object.fromEntries(entries);
  return buildHubData(registry, new Date().toISOString());
}
